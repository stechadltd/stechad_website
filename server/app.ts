import express, { type Express, type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import {
  buildWhitepaperUserEmail,
  generateWhitepaperPdf,
  loadWhitepaperContent,
} from './whitepaperService.ts';
import {
  classifyGeminiError,
  generateFollowUpSuggestions,
  streamAdvisorReply,
  type AdvisorPersonaId,
  type AdvisorSpeedMode,
  type ChatTurnInput,
} from './geminiService.ts';

dotenv.config();

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NOW_REGION
);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'stechad-data')
  : path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

export type SubmissionType =
  | 'contact'
  | 'consultation'
  | 'newsletter'
  | 'career_application'
  | 'whitepaper_download';

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  submittedAt: string;
  payload: Record<string, unknown>;
  emailDispatched: boolean;
  emailError?: string;
}

let writeLock: Promise<void> = Promise.resolve();

async function ensureStore(): Promise<SubmissionRecord[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    await fs.writeFile(SUBMISSIONS_FILE, '[]', 'utf8');
    return [];
  }
}

async function persistSubmission(record: SubmissionRecord): Promise<boolean> {
  let persisted = false;
  writeLock = writeLock
    .then(async () => {
      const existing = await ensureStore();
      existing.unshift(record);
      await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
      persisted = true;
    })
    .catch((err) => {
      console.warn('Submission storage warning:', err instanceof Error ? err.message : err);
      persisted = false;
    });
  await writeLock;
  return persisted;
}

function cleanEnv(val: string | undefined): string {
  return (val || '').trim().replace(/^["']|["']$/g, '');
}

function getSmtpConfig() {
  const host = cleanEnv(process.env.SMTP_HOST);
  const port = Number(cleanEnv(process.env.SMTP_PORT) || 587);
  const secureFlag = cleanEnv(process.env.SMTP_SECURE).toLowerCase();
  const secure = secureFlag === 'true' || port === 465;
  const user = cleanEnv(process.env.SMTP_USER);
  const pass = (process.env.SMTP_PASS || '').replace(/[\r\n]+/g, '');
  const from = cleanEnv(process.env.SMTP_FROM) || user || 'no-reply@stechad.com';
  const to = cleanEnv(process.env.SMTP_TO) || 'sales@stechad.com';
  const hrTo = cleanEnv(process.env.SMTP_HR_TO) || 'hr@stechad.com';
  return { host, port, secure, user, pass, from, to, hrTo };
}

function getMissingSmtpVars(): string[] {
  const cfg = getSmtpConfig();
  const missing: string[] = [];
  if (!cfg.host) missing.push('SMTP_HOST');
  if (!cfg.user) missing.push('SMTP_USER');
  if (!cfg.pass.trim()) missing.push('SMTP_PASS');
  return missing;
}

interface EmailDispatchOptions {
  subject: string;
  textBody: string;
  htmlBody?: string;
  recipientOverride?: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer; contentType?: string }[];
}

function createSmtpTransporter() {
  const cfg = getSmtpConfig();
  return {
    cfg,
    transporter: nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
    }),
  };
}

async function tryDispatchEmail(
  subjectOrOptions: string | EmailDispatchOptions,
  textBodyArg?: string,
  recipientOverrideArg?: string
): Promise<{ dispatched: boolean; error?: string }> {
  const opts: EmailDispatchOptions =
    typeof subjectOrOptions === 'string'
      ? { subject: subjectOrOptions, textBody: textBodyArg || '', recipientOverride: recipientOverrideArg }
      : subjectOrOptions;

  const missing = getMissingSmtpVars();
  if (missing.length > 0) {
    return { dispatched: false };
  }

  try {
    const { cfg, transporter } = createSmtpTransporter();
    await transporter.sendMail({
      from: cfg.from,
      to: opts.recipientOverride || cfg.to,
      replyTo: opts.replyTo,
      subject: opts.subject,
      text: opts.textBody,
      html: opts.htmlBody,
      attachments: opts.attachments,
    });

    return { dispatched: true };
  } catch (err) {
    return {
      dispatched: false,
      error: err instanceof Error ? err.message : 'SMTP transport failed',
    };
  }
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function nonEmpty(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

export function createApp(): Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', async (_req: Request, res: Response) => {
    const missingSmtp = getMissingSmtpVars();
    res.json({
      ok: true,
      service: 'stechad-platform',
      runtime: IS_SERVERLESS ? 'serverless' : 'node',
      smtpConfigured: missingSmtp.length === 0,
      missingSmtpVars: missingSmtp,
    });
  });

  app.get('/api/smtp/verify', async (_req: Request, res: Response) => {
    const missingSmtp = getMissingSmtpVars();
    const cfg = getSmtpConfig();
    if (missingSmtp.length > 0) {
      res.json({
        ok: false,
        smtpConfigured: false,
        missingSmtpVars: missingSmtp,
        error: 'Missing required SMTP environment variables.',
      });
      return;
    }

    try {
      const { transporter } = createSmtpTransporter();
      await transporter.verify();
      res.json({
        ok: true,
        smtpConfigured: true,
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        userConfigured: Boolean(cfg.user),
      });
    } catch (err) {
      res.json({
        ok: false,
        smtpConfigured: true,
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        error: err instanceof Error ? err.message : 'SMTP verification failed',
      });
    }
  });

  app.get('/api/submissions/summary', async (_req: Request, res: Response) => {
    let totalPersisted = 0;
    try {
      const records = await ensureStore();
      totalPersisted = records.length;
    } catch {
      totalPersisted = 0;
    }
    const missingSmtp = getMissingSmtpVars();
    res.json({
      totalPersisted,
      smtpConfigured: missingSmtp.length === 0,
      missingSmtpVars: missingSmtp,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const { email, name, location, challenge, serviceArea, preference } = req.body ?? {};
    if (!isValidEmail(email) || !nonEmpty(name) || !nonEmpty(location)) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address, name/company name, and location.',
      });
      return;
    }

    const emailResult = await tryDispatchEmail({
      subject: `[Stechad Contact] Inquiry from ${name.trim()} (${location.trim()})`,
      textBody: `Name/Company: ${name}\nEmail: ${email}\nLocation: ${location}\nService Area: ${serviceArea || 'General'}\nPreference: ${preference || 'Not specified'}\n\nIT Challenge:\n${challenge || 'N/A'}`,
      replyTo: email.trim(),
    });

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: 'contact',
      submittedAt: new Date().toISOString(),
      payload: { email: email.trim(), name: name.trim(), location: location.trim(), challenge, serviceArea, preference },
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
    };
    const persisted = await persistSubmission(record);

    const missingSmtp = getMissingSmtpVars();
    const smtpConfigured = missingSmtp.length === 0;
    res.json({
      ok: true,
      id: record.id,
      persisted,
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
      smtpConfigured,
      missingSmtpVars: missingSmtp,
      message: emailResult.dispatched
        ? `Your inquiry has been saved and routed to ${getSmtpConfig().to}.`
        : smtpConfigured
          ? 'Your inquiry has been saved to Stechad records, but SMTP email delivery failed.'
          : 'Your inquiry has been saved to Stechad records. External SMTP credentials are required for live email dispatch.',
    });
  });

  app.post('/api/consultation', async (req: Request, res: Response) => {
    const { name, email, company, phone, region, infrastructureFocus, timeline, notes } = req.body ?? {};
    if (!nonEmpty(name) || !isValidEmail(email) || !nonEmpty(company)) {
      res.status(400).json({
        ok: false,
        error: 'Please provide your name, work email, and company name.',
      });
      return;
    }

    const emailResult = await tryDispatchEmail({
      subject: `[Stechad Free IT Consultation] ${company.trim()} — ${name.trim()}`,
      textBody: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCompany: ${company}\nRegion: ${region || 'Europe / Africa'}\nFocus: ${infrastructureFocus || 'Infrastructure Audit'}\nTimeline: ${timeline || 'Immediate'}\n\nNotes:\n${notes || 'N/A'}`,
      replyTo: email.trim(),
    });

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: 'consultation',
      submittedAt: new Date().toISOString(),
      payload: { name: name.trim(), email: email.trim(), company: company.trim(), phone, region, infrastructureFocus, timeline, notes },
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
    };
    const persisted = await persistSubmission(record);

    const missingSmtp = getMissingSmtpVars();
    const smtpConfigured = missingSmtp.length === 0;
    res.json({
      ok: true,
      id: record.id,
      persisted,
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
      smtpConfigured,
      missingSmtpVars: missingSmtp,
      message: emailResult.dispatched
        ? 'Consultation request confirmed and sent to our engineering advisory team.'
        : smtpConfigured
          ? 'Consultation request saved locally, but SMTP email delivery failed.'
          : 'Consultation request recorded locally. Configure SMTP_* environment variables to enable direct email notifications.',
    });
  });

  app.post('/api/newsletter', async (req: Request, res: Response) => {
    const { email } = req.body ?? {};
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const emailResult = await tryDispatchEmail(
      `[Stechad Newsletter] New Subscriber: ${email.trim()}`,
      `New newsletter subscription registered for: ${email.trim()}`
    );

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: 'newsletter',
      submittedAt: new Date().toISOString(),
      payload: { email: email.trim() },
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
    };
    const persisted = await persistSubmission(record);

    const missingSmtp = getMissingSmtpVars();
    const smtpConfigured = missingSmtp.length === 0;
    res.json({
      ok: true,
      id: record.id,
      persisted,
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
      smtpConfigured,
      missingSmtpVars: missingSmtp,
      message: emailResult.dispatched
        ? 'You have been successfully subscribed to Stechad updates.'
        : smtpConfigured
          ? 'Subscription recorded, but SMTP email notification failed.'
          : 'Subscription recorded in Stechad storage. SMTP credentials are needed for automated welcome emails.',
    });
  });

  app.post('/api/careers/apply', async (req: Request, res: Response) => {
    const { fullName, email, phone, roleTitle, location, workModel, portfolioUrl, cvFileName, coverNote } = req.body ?? {};
    if (!nonEmpty(fullName) || !isValidEmail(email) || !nonEmpty(roleTitle)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter your full name, valid email, and target role.',
      });
      return;
    }

    const cfg = getSmtpConfig();
    const emailResult = await tryDispatchEmail({
      subject: `[Stechad Careers] Application for ${roleTitle.trim()} — ${fullName.trim()}`,
      textBody: `Candidate: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nRole: ${roleTitle}\nLocation: ${location || 'N/A'}\nWork Model: ${workModel || 'Flexible'}\nLinkedIn/Portfolio: ${portfolioUrl || 'N/A'}\nCV Reference: ${cvFileName || 'Submitted via portal'}\n\nCover Note:\n${coverNote || 'N/A'}`,
      recipientOverride: cfg.hrTo,
      replyTo: email.trim(),
    });

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: 'career_application',
      submittedAt: new Date().toISOString(),
      payload: { fullName: fullName.trim(), email: email.trim(), phone, roleTitle, location, workModel, portfolioUrl, cvFileName, coverNote },
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
    };
    const persisted = await persistSubmission(record);

    const missingSmtp = getMissingSmtpVars();
    const smtpConfigured = missingSmtp.length === 0;
    res.json({
      ok: true,
      id: record.id,
      persisted,
      emailDispatched: emailResult.dispatched,
      emailError: emailResult.error,
      smtpConfigured,
      missingSmtpVars: missingSmtp,
      message: emailResult.dispatched
        ? `Application submitted and forwarded to ${cfg.hrTo}.`
        : smtpConfigured
          ? 'Application saved in Stechad recruitment records, but SMTP email forwarding failed.'
          : 'Application persisted in Stechad recruitment records. Direct email forwarding to hr@stechad.com requires SMTP configuration.',
    });
  });

  app.post('/api/sales/download', async (req: Request, res: Response) => {
    const { name, email, phone, role, industry } = req.body ?? {};
    if (!nonEmpty(name) || !isValidEmail(email) || !nonEmpty(phone) || !nonEmpty(role) || !nonEmpty(industry)) {
      res.status(400).json({
        ok: false,
        error: 'Please complete all required fields to unlock and download the guide.',
      });
      return;
    }

    const whitepaperContent = await loadWhitepaperContent();
    const pdfBuffer = await generateWhitepaperPdf(whitepaperContent);
    const userEmailContent = buildWhitepaperUserEmail(whitepaperContent, name.trim());

    const [internalLeadResult, userEmailResult] = await Promise.all([
      tryDispatchEmail({
        subject: `[Stechad Whitepaper Lead] ${name.trim()} (${industry.trim()})`,
        textBody: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRole: ${role}\nIndustry: ${industry}\nResource: ${whitepaperContent.documentMeta.title} (PDF)`,
        replyTo: email.trim(),
      }),
      tryDispatchEmail({
        subject: userEmailContent.subject,
        textBody: userEmailContent.text,
        htmlBody: userEmailContent.html,
        recipientOverride: email.trim(),
        attachments: [
          {
            filename: whitepaperContent.documentMeta.filename,
            content: pdfBuffer,
            contentType: 'application/pdf',
          },
        ],
      }),
    ]);

    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: 'whitepaper_download',
      submittedAt: new Date().toISOString(),
      payload: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role,
        industry,
        userEmailDispatched: userEmailResult.dispatched,
      },
      emailDispatched: internalLeadResult.dispatched,
      emailError: internalLeadResult.error || userEmailResult.error,
    };
    const persisted = await persistSubmission(record);

    const missingSmtp = getMissingSmtpVars();
    const smtpConfigured = missingSmtp.length === 0;
    const emailError = internalLeadResult.error || userEmailResult.error;
    res.json({
      ok: true,
      id: record.id,
      persisted,
      emailDispatched: internalLeadResult.dispatched,
      userEmailDispatched: userEmailResult.dispatched,
      emailError,
      smtpConfigured,
      missingSmtpVars: missingSmtp,
      downloadUrl: '/api/whitepaper/exposing-hidden-it-financial-pitfalls',
      pdfBase64: pdfBuffer.toString('base64'),
      message: userEmailResult.dispatched
        ? `Your PDF guide "${whitepaperContent.documentMeta.title}" is downloading now, and a copy has been emailed to ${email.trim()}.`
        : smtpConfigured
          ? `Your PDF guide "${whitepaperContent.documentMeta.title}" is downloading now, but SMTP email delivery to ${email.trim()} failed.`
          : `Your PDF guide "${whitepaperContent.documentMeta.title}" is downloading now. Configure SMTP credentials to also deliver the branded PDF copy directly to ${email.trim()}.`,
    });
  });

  app.get('/api/whitepaper/exposing-hidden-it-financial-pitfalls', async (_req: Request, res: Response) => {
    try {
      const whitepaperContent = await loadWhitepaperContent();
      const pdfBuffer = await generateWhitepaperPdf(whitepaperContent);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${whitepaperContent.documentMeta.filename}"`
      );
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.end(pdfBuffer);
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to generate PDF guide.',
      });
    }
  });

  app.post('/api/chat/stream', async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const persona: AdvisorPersonaId =
      body.persona === 'security' || body.persona === 'delivery' ? body.persona : 'architect';
    const speedMode: AdvisorSpeedMode = body.speedMode === 'fast' ? 'fast' : 'story';
    const currentPath = typeof body.currentPath === 'string' ? body.currentPath : undefined;

    if (!message || message.length > 2000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a message (up to 2,000 characters) to consult Stechad AI Advisor.',
      });
      return;
    }

    const history: ChatTurnInput[] = rawHistory
      .filter(
        (item: unknown): item is ChatTurnInput =>
          typeof item === 'object' &&
          item !== null &&
          ((item as ChatTurnInput).role === 'user' || (item as ChatTurnInput).role === 'model') &&
          typeof (item as ChatTurnInput).text === 'string'
      )
      .slice(-16);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const fullReply = await streamAdvisorReply(
        { message, history, persona, speedMode, currentPath },
        (chunk) => sendEvent({ type: 'chunk', text: chunk })
      );

      const suggestions = await generateFollowUpSuggestions(message, fullReply, persona);
      sendEvent({ type: 'done', suggestions });
      res.end();
    } catch (err) {
      const { status, message: errorMessage } = classifyGeminiError(err);
      sendEvent({ type: 'error', status, error: errorMessage });
      res.end();
    }
  });

  return app;
}
