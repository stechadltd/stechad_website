import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

export interface WhitepaperPitfall {
  code: string;
  title: string;
  description: string;
  financialImpact: string;
}

export interface WhitepaperRoadmapStep {
  title: string;
  detail: string;
}

export interface WhitepaperContent {
  documentMeta: {
    slug: string;
    filename: string;
    badge: string;
    title: string;
    subtitle: string;
    preparedBy: string;
    offices: string;
    contactLine: string;
    consultationUrl: string;
  };
  executiveSummary: {
    heading: string;
    paragraphs: string[];
  };
  pitfalls: {
    heading: string;
    items: WhitepaperPitfall[];
  };
  roadmap: {
    heading: string;
    steps: WhitepaperRoadmapStep[];
  };
  closingCta: {
    heading: string;
    description: string;
    buttonLabel: string;
    footerNote: string;
  };
  emailTemplate: {
    subject: string;
    preheader: string;
    greetingTemplate: string;
    introParagraph: string;
    highlightsHeading: string;
    closingNote: string;
    ctaLabel: string;
    signatureName: string;
    signatureDetails: string;
    footerDisclaimer: string;
  };
}

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));

async function resolveExistingPath(...segments: string[]): Promise<string> {
  const candidates = [
    path.resolve(process.cwd(), ...segments),
    path.resolve(MODULE_DIR, '..', ...segments),
  ];
  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // try next path candidate
    }
  }
  return candidates[0];
}

export async function loadWhitepaperContent(): Promise<WhitepaperContent> {
  const jsonPath = await resolveExistingPath('content', 'exposing-hidden-it-financial-pitfalls.json');
  const raw = await fs.readFile(jsonPath, 'utf8');
  return JSON.parse(raw) as WhitepaperContent;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function generateWhitepaperPdf(content: WhitepaperContent): Promise<Buffer> {
  let logoBuffer: Buffer | null = null;
  try {
    const logoPath = await resolveExistingPath('public', 'assets', 'stechad', 'Logo-white-300x115.png');
    logoBuffer = await fs.readFile(logoPath);
  } catch {
    logoBuffer = null;
  }

  return await new Promise<Buffer>((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 48, bottom: 54, left: 50, right: 50 },
      bufferPages: true,
      info: {
        Title: content.documentMeta.title,
        Author: content.documentMeta.preparedBy,
        Subject: content.documentMeta.subtitle,
        Creator: 'Stechad Ltd',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageWidth = doc.page.width;
    const contentWidth = pageWidth - 100;
    const crimson = '#8C0000';
    const deepCrimson = '#630000';
    const ink = '#16181D';
    const muted = '#475569';
    const softBg = '#FAF8F8';
    const borderCol = '#E2E8F0';

    const ensureSpace = (neededHeight: number) => {
      if (doc.y + neededHeight > doc.page.height - 64) {
        doc.addPage();
      }
    };

    // Cover Header Band
    doc.rect(0, 0, pageWidth, 12).fill(deepCrimson);
    doc.rect(0, 12, pageWidth, 168).fill(crimson);

    if (logoBuffer) {
      try {
        doc.image(logoBuffer, 50, 28, { height: 34 });
      } catch {
        doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(16).text('STECHAD', 50, 34);
      }
    } else {
      doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(16).text('STECHAD', 50, 34);
    }

    doc
      .fillColor('#FECDD3')
      .font('Helvetica-Bold')
      .fontSize(8.5)
      .text(content.documentMeta.badge, 50, 74, { width: contentWidth, characterSpacing: 0.6 });

    doc
      .fillColor('#FFFFFF')
      .font('Helvetica-Bold')
      .fontSize(22)
      .text(content.documentMeta.title, 50, 92, { width: contentWidth });

    doc
      .fillColor('#FFE4E6')
      .font('Helvetica')
      .fontSize(10.5)
      .text(content.documentMeta.subtitle, 50, 124, { width: contentWidth, lineGap: 3 });

    // Metadata Bar
    doc.rect(0, 180, pageWidth, 44).fill(softBg);
    doc
      .strokeColor(borderCol)
      .lineWidth(0.75)
      .moveTo(0, 224)
      .lineTo(pageWidth, 224)
      .stroke();

    doc
      .fillColor(muted)
      .font('Helvetica-Bold')
      .fontSize(8)
      .text(content.documentMeta.preparedBy, 50, 190, { width: contentWidth });
    doc
      .fillColor(ink)
      .font('Helvetica')
      .fontSize(8)
      .text(`${content.documentMeta.offices}  |  ${content.documentMeta.contactLine}`, 50, 204, {
        width: contentWidth,
      });

    doc.y = 244;

    // 1. Executive Summary
    doc.fillColor(crimson).font('Helvetica-Bold').fontSize(13).text(content.executiveSummary.heading, 50, doc.y);
    doc.moveDown(0.45);
    for (const para of content.executiveSummary.paragraphs) {
      doc.fillColor(ink).font('Helvetica').fontSize(10).text(para, 50, doc.y, {
        width: contentWidth,
        lineGap: 3.5,
      });
      doc.moveDown(0.55);
    }

    doc.moveDown(0.4);

    // 2. Five Hidden IT Financial Pitfalls
    ensureSpace(80);
    doc.fillColor(crimson).font('Helvetica-Bold').fontSize(13).text(content.pitfalls.heading, 50, doc.y);
    doc.moveDown(0.6);

    for (const item of content.pitfalls.items) {
      doc.font('Helvetica-Bold').fontSize(11);
      const titleH = doc.heightOfString(item.title, { width: contentWidth - 46 });
      doc.font('Helvetica').fontSize(9.5);
      const descH = doc.heightOfString(item.description, { width: contentWidth - 46, lineGap: 2.5 });
      const impactText = `Financial Impact: ${item.financialImpact}`;
      doc.font('Helvetica-Bold').fontSize(8.5);
      const impactH = doc.heightOfString(impactText, { width: contentWidth - 46 });
      const cardHeight = Math.max(78, 26 + titleH + descH + impactH + 14);

      ensureSpace(cardHeight + 12);
      const cardTop = doc.y;

      doc.roundedRect(50, cardTop, contentWidth, cardHeight, 6).fillAndStroke(softBg, borderCol);

      // Crimson code badge
      doc.roundedRect(62, cardTop + 13, 24, 20, 4).fill(crimson);
      doc
        .fillColor('#FFFFFF')
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .text(item.code, 62, cardTop + 18, { width: 24, align: 'center' });

      // Pitfall copy
      doc
        .fillColor(ink)
        .font('Helvetica-Bold')
        .fontSize(11)
        .text(item.title, 96, cardTop + 13, { width: contentWidth - 58 });

      doc
        .fillColor(muted)
        .font('Helvetica')
        .fontSize(9.5)
        .text(item.description, 96, cardTop + 17 + titleH, {
          width: contentWidth - 58,
          lineGap: 2.5,
        });

      doc
        .fillColor(crimson)
        .font('Helvetica-Bold')
        .fontSize(8.5)
        .text(impactText, 96, cardTop + 23 + titleH + descH, {
          width: contentWidth - 58,
        });

      doc.y = cardTop + cardHeight + 10;
    }

    doc.moveDown(0.5);

    // 3. Cost-Optimization Roadmap
    ensureSpace(120);
    doc.fillColor(crimson).font('Helvetica-Bold').fontSize(13).text(content.roadmap.heading, 50, doc.y);
    doc.moveDown(0.5);

    content.roadmap.steps.forEach((step, idx) => {
      doc.font('Helvetica-Bold').fontSize(10);
      const titleH = doc.heightOfString(step.title, { width: contentWidth - 26 });
      doc.font('Helvetica').fontSize(9.5);
      const detailH = doc.heightOfString(step.detail, { width: contentWidth - 26, lineGap: 2 });
      const blockH = titleH + detailH + 12;

      ensureSpace(blockH);
      const top = doc.y;

      doc.circle(58, top + 6, 4).fill(crimson);
      doc
        .fillColor(ink)
        .font('Helvetica-Bold')
        .fontSize(10)
        .text(`${idx + 1}. ${step.title}`, 70, top, { width: contentWidth - 20 });
      doc
        .fillColor(muted)
        .font('Helvetica')
        .fontSize(9.5)
        .text(step.detail, 70, top + titleH + 2, { width: contentWidth - 20, lineGap: 2 });

      doc.y = top + blockH;
    });

    doc.moveDown(0.7);

    // Closing CTA Box
    ensureSpace(92);
    const ctaTop = doc.y;
    doc.roundedRect(50, ctaTop, contentWidth, 82, 8).fill(crimson);
    doc
      .fillColor('#FFFFFF')
      .font('Helvetica-Bold')
      .fontSize(12)
      .text(content.closingCta.heading, 66, ctaTop + 14, { width: contentWidth - 32 });
    doc
      .fillColor('#FFE4E6')
      .font('Helvetica')
      .fontSize(9.5)
      .text(content.closingCta.description, 66, ctaTop + 32, { width: contentWidth - 32 });
    doc
      .fillColor('#FFFFFF')
      .font('Helvetica-Bold')
      .fontSize(9)
      .text(`${content.closingCta.buttonLabel}  —  ${content.closingCta.footerNote}`, 66, ctaTop + 56, {
        width: contentWidth - 32,
        link: content.documentMeta.consultationUrl,
      });

    // Page footers across all generated pages
    const pageRange = doc.bufferedPageRange();
    for (let i = pageRange.start; i < pageRange.start + pageRange.count; i++) {
      doc.switchToPage(i);
      const savedBottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc
        .fillColor('#94A3B8')
        .font('Helvetica')
        .fontSize(8)
        .text(
          `Stechad Ltd  |  ${content.documentMeta.title}  |  Page ${i + 1} of ${pageRange.count}`,
          50,
          doc.page.height - 34,
          { width: contentWidth, align: 'center', lineBreak: false }
        );
      doc.page.margins.bottom = savedBottom;
    }

    doc.end();
  });
}

export function buildWhitepaperUserEmail(
  content: WhitepaperContent,
  recipientName: string
): { subject: string; html: string; text: string } {
  const safeName = escapeHtml(recipientName.trim() || 'there');
  const greeting = content.emailTemplate.greetingTemplate.replace('{{name}}', safeName);
  const plainGreeting = content.emailTemplate.greetingTemplate.replace('{{name}}', recipientName.trim() || 'there');

  const pitfallsRowsHtml = content.pitfalls.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; vertical-align: top;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td width="34" style="vertical-align: top; padding-top: 2px;">
                <span style="display: inline-block; width: 24px; height: 22px; line-height: 22px; text-align: center; background-color: #8C0000; color: #FFFFFF; font-size: 11px; font-weight: 700; border-radius: 4px; font-family: Arial, sans-serif;">
                  ${escapeHtml(item.code)}
                </span>
              </td>
              <td style="vertical-align: top; font-family: Arial, Helvetica, sans-serif;">
                <div style="font-size: 14px; font-weight: 700; color: #16181D; margin-bottom: 3px;">
                  ${escapeHtml(item.title)}
                </div>
                <div style="font-size: 13px; line-height: 1.5; color: #475569;">
                  ${escapeHtml(item.financialImpact)}
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(content.emailTemplate.subject)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #FAF8F8; font-family: Arial, Helvetica, sans-serif; color: #16181D;">
    <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">
      ${escapeHtml(content.emailTemplate.preheader)}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #FAF8F8; padding: 28px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
            <!-- Crimson Brand Header -->
            <tr>
              <td style="background-color: #630000; height: 6px; font-size: 0; line-height: 0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="background-color: #8C0000; padding: 28px 32px; color: #FFFFFF;">
                <div style="font-size: 11px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #FECDD3; margin-bottom: 8px;">
                  STECHAD EXECUTIVE RESOURCE
                </div>
                <h1 style="margin: 0; font-size: 24px; line-height: 1.25; font-weight: 800; color: #FFFFFF;">
                  ${escapeHtml(content.documentMeta.title)}
                </h1>
                <p style="margin: 8px 0 0 0; font-size: 14px; line-height: 1.5; color: #FFE4E6;">
                  ${escapeHtml(content.documentMeta.subtitle)}
                </p>
              </td>
            </tr>

            <!-- Main Message Body -->
            <tr>
              <td style="padding: 30px 32px 24px 32px;">
                <p style="margin: 0 0 14px 0; font-size: 16px; font-weight: 700; color: #16181D;">
                  ${greeting}
                </p>
                <p style="margin: 0 0 22px 0; font-size: 14px; line-height: 1.65; color: #334155;">
                  ${escapeHtml(content.emailTemplate.introParagraph)}
                </p>

                <!-- Highlight Box -->
                <div style="background-color: #FAF8F8; border: 1px solid #E2E8F0; border-radius: 8px; padding: 18px 20px; margin-bottom: 24px;">
                  <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #8C0000; margin-bottom: 8px;">
                    ${escapeHtml(content.emailTemplate.highlightsHeading)}
                  </div>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    ${pitfallsRowsHtml}
                  </table>
                </div>

                <p style="margin: 0 0 22px 0; font-size: 14px; line-height: 1.65; color: #334155;">
                  ${escapeHtml(content.emailTemplate.closingNote)}
                </p>

                <!-- Primary Crimson CTA Button -->
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom: 26px;">
                  <tr>
                    <td style="border-radius: 6px; background-color: #8C0000;">
                      <a href="${escapeHtml(content.documentMeta.consultationUrl)}" target="_blank" style="display: inline-block; padding: 13px 24px; font-size: 14px; font-weight: 700; color: #FFFFFF; text-decoration: none; border-radius: 6px;">
                        ${escapeHtml(content.emailTemplate.ctaLabel)} &rarr;
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Signature -->
                <div style="border-top: 1px solid #E2E8F0; padding-top: 18px; font-size: 13px; line-height: 1.6; color: #475569;">
                  <strong style="color: #16181D;">${escapeHtml(content.emailTemplate.signatureName)}</strong><br />
                  ${escapeHtml(content.emailTemplate.signatureDetails)}
                </div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color: #FAF8F8; border-top: 1px solid #E2E8F0; padding: 18px 32px; font-size: 11px; line-height: 1.5; color: #64748B; text-align: center;">
                <div>${escapeHtml(content.documentMeta.offices)}</div>
                <div style="margin-top: 6px;">${escapeHtml(content.emailTemplate.footerDisclaimer)}</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    content.documentMeta.badge,
    content.documentMeta.title,
    '',
    plainGreeting,
    '',
    content.emailTemplate.introParagraph,
    '',
    content.emailTemplate.highlightsHeading,
    ...content.pitfalls.items.map((item) => `  [${item.code}] ${item.title} — ${item.financialImpact}`),
    '',
    content.emailTemplate.closingNote,
    `${content.emailTemplate.ctaLabel}: ${content.documentMeta.consultationUrl}`,
    '',
    content.emailTemplate.signatureName,
    content.emailTemplate.signatureDetails,
  ].join('\n');

  return {
    subject: content.emailTemplate.subject,
    html,
    text,
  };
}
