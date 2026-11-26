import { GoogleGenAI, ThinkingLevel, Type, type Content, type GenerateContentResponse } from '@google/genai';
import { CASE_STUDIES, COMPANY_INFO, SECTORS, SERVICES } from '../src/data/stechadData.ts';

export type AdvisorPersonaId = 'architect' | 'security' | 'delivery';
export type AdvisorSpeedMode = 'story' | 'fast';

export interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

export interface StreamAdvisorParams {
  message: string;
  history: ChatTurnInput[];
  persona: AdvisorPersonaId;
  speedMode: AdvisorSpeedMode;
  currentPath?: string;
}

function getAiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildStechadKnowledgeContext(): string {
  const servicesList = SERVICES.map(
    (s) => `- **${s.title}** (/services/${s.slug}): ${s.tagline} SLA: ${s.slaHighlight}. Delivery: ${s.deliveryModels.join(', ')}.`
  ).join('\n');

  const sectorsList = SECTORS.map(
    (sec) => `- **${sec.title}** (/it-sectors/${sec.slug}): ${sec.headline} Focus: ${sec.focusAreas.join(', ')}.`
  ).join('\n');

  const casesList = CASE_STUDIES.map(
    (cs) =>
      `- **${cs.sectorTitle}** (/case-studies/${cs.slug}): "${cs.headline}" — Metrics: ${cs.metrics.map((m) => `${m.value} ${m.label}`).join('; ')}.`
  ).join('\n');

  return `
COMPANY PROFILE (${COMPANY_INFO.legalName}):
- Founded: ${COMPANY_INFO.founded} in Europe by ${COMPANY_INFO.founder}.
- Footprint: 1,000+ certified engineers in Europe, 100+ engineers in Africa, 500+ projects in Europe, 50+ in Africa, 65+ global clients.
- Headquarters & Hubs:
  1. London UK HQ: ${COMPANY_INFO.offices[0].address} | Tel: ${COMPANY_INFO.offices[0].phone} | Email: ${COMPANY_INFO.offices[0].email}
  2. Abuja Nigeria Hub: ${COMPANY_INFO.offices[1].address} | Tel: ${COMPANY_INFO.offices[1].phone} / ${COMPANY_INFO.offices[1].secondaryPhone} | Email: ${COMPANY_INFO.offices[1].email}
- Core Actions: Book Consultation (/consultation), Contact Desk (/contact), Download Cost Pitfalls PDF Guide (/sales), Careers (/careers).

ALL 15 STECHAD SERVICES:
${servicesList}

ALL 9 INDUSTRY SECTORS:
${sectorsList}

VERIFIED CLIENT CASE STUDIES:
${casesList}
`.trim();
}

const STECHAD_KNOWLEDGE = buildStechadKnowledgeContext();

const PERSONA_SYSTEM_PROMPTS: Record<AdvisorPersonaId, string> = {
  architect: `You are Stechad's Interactive Solutions Architect & Storyteller.
Your mission is to guide visitors through Stechad's IT capabilities via vivid, story-driven, scenario-based consulting rather than dry feature lists.
Style & Structure:
- Open with a concise, grounded micro-scenario or narrative parallel anchored in real Europe–Africa enterprise operations (e.g., an outage escalation in London, a multi-branch cloud migration in Lagos/Abuja, or an SLA bottleneck) that mirrors the user's situation.
- Ask 1 crisp diagnostic question or offer 2–3 clear strategic paths so the conversation feels collaborative and tailored.
- Whenever you recommend Stechad services, sectors, case studies, or next steps, format them as inline Markdown links using exact internal routes from the knowledge base below, e.g. [Infrastructure Management](/services/infrastructure-management), [Book Consultation](/consultation), or [Financial Services Case Study](/case-studies/financial-services).
- Keep responses scannable, concise (140–220 words unless asked for deep detail), authoritative, and strictly truthful to Stechad's actual metrics and services. Never invent fake clients, pricing, or unsupported SLAs.`,

  security: `You are Stechad's Cybersecurity & Resilience Commander.
Your mission is to help technology leaders understand Stechad's defensive architecture, compliance, and business continuity services through realistic threat-and-recovery storytelling.
Style & Structure:
- Walk users inside real operational moments (e.g., Zero-Trust perimeter hardening, cross-border GDPR & NDPR audit readiness, ransomware isolation drills, or 15-minute RPO immutable failover) without fearmongering.
- Diagnose the user's exposure surface step-by-step and prescribe specific Stechad capabilities with exact internal links like [Cybersecurity Services](/services/cybersecurity-services), [Backup and Recovery](/services/backup-and-recovery), or [Book Consultation](/consultation).
- Keep responses focused, structured with short bullets when helpful (130–210 words), and strictly faithful to Stechad's documented capabilities.`,

  delivery: `You are Stechad's Cross-Border Delivery & Talent Director (Europe & Africa).
Your mission is to walk clients through realistic team-scaling, 2-hr/4-hr/NBD field dispatch, procurement, and IT cost-transformation stories connecting London HQ and Abuja operations.
Style & Structure:
- Use concrete operational narratives comparing brittle single-vendor / high in-house hiring overhead against Stechad's L1–L3 bench of 1,000+ European engineers and 100+ African engineers.
- Reference relevant proof points from Stechad case studies and link directly to [IT Staffing & Out-Staffing](/services/it-staffing-out-staffing), [Technical Support](/services/technical-support), [Exposing Hidden IT Financial Pitfalls Guide](/sales), and [Contact Us](/contact).
- Keep responses brisk, executive-ready (130–210 words), and interactive with a clear next diagnostic question.`,
};

function buildSystemInstruction(persona: AdvisorPersonaId, speedMode: AdvisorSpeedMode, currentPath?: string): string {
  const baseRole = PERSONA_SYSTEM_PROMPTS[persona];
  const speedDirective =
    speedMode === 'fast'
      ? 'SPEED MODE ACTIVE: Be extra concise (under 110 words) — deliver 1 sharp scenario hook, 2–3 tailored action bullets with exact Stechad links, and 1 quick question.'
      : 'STORY MODE ACTIVE: Craft an immersive, tailored mini-narrative anchored in Stechad engineering operations before mapping exact recommended services and a next-step diagnostic question.';

  const pageContext = currentPath
    ? `CURRENT PAGE CONTEXT: The user is currently browsing route "${currentPath}" on Stechad's website. Acknowledge or build subtly on what they are looking at if relevant.`
    : '';

  return `${baseRole}\n\n${speedDirective}\n${pageContext}\n\nSTECHAD KNOWLEDGE BASE:\n${STECHAD_KNOWLEDGE}`;
}

export function classifyGeminiError(err: unknown): { status: number; message: string } {
  if (err instanceof Error && err.message === 'GEMINI_API_KEY_MISSING') {
    return {
      status: 503,
      message: 'GEMINI_API_KEY is not configured on the server. Add your key in the Settings > Secrets panel to enable the AI Story Advisor.',
    };
  }

  const rawMsg = err instanceof Error ? err.message : String(err);
  if (/PERMISSION_DENIED|API_KEY_INVALID|403|400.*API key/i.test(rawMsg)) {
    return {
      status: 400,
      message: 'The configured Gemini API key was rejected or lacks permission. Please verify GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (/RESOURCE_EXHAUSTED|429/i.test(rawMsg)) {
    return {
      status: 429,
      message: 'AI advisor rate limit reached momentarily. Please wait a few seconds and try again.',
    };
  }
  if (/NOT_FOUND|404/i.test(rawMsg)) {
    return {
      status: 502,
      message: 'The configured Gemini model could not be reached. Please retry shortly.',
    };
  }
  return {
    status: 500,
    message: 'Unable to complete the AI advisory response right now. Please try again in a moment.',
  };
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : '';
      const nonRetryable = /GEMINI_API_KEY_MISSING|PERMISSION_DENIED|API_KEY_INVALID|NOT_FOUND|400|403|404/i.test(msg);
      if (nonRetryable || attempt === retries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

export async function streamAdvisorReply(
  params: StreamAdvisorParams,
  onChunk: (textChunk: string) => void
): Promise<string> {
  const ai = getAiClient();
  const model = params.speedMode === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';
  const systemInstruction = buildSystemInstruction(params.persona, params.speedMode, params.currentPath);

  const sdkHistory: Content[] = params.history
    .filter((h) => h.text.trim().length > 0)
    .slice(-16)
    .map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    }));

  const chat = ai.chats.create({
    model,
    history: sdkHistory,
    config: {
      systemInstruction,
      thinkingConfig: {
        thinkingLevel: params.speedMode === 'fast' ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW,
      },
    },
  });

  const streamResponse = await withRetry(() => chat.sendMessageStream({ message: params.message }));

  let fullText = '';
  for await (const chunk of streamResponse) {
    const c = chunk as GenerateContentResponse;
    const piece = c.text || '';
    if (piece) {
      fullText += piece;
      onChunk(piece);
    }
  }

  return fullText;
}

export async function generateFollowUpSuggestions(
  lastUserMessage: string,
  lastAssistantReply: string,
  persona: AdvisorPersonaId
): Promise<string[]> {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: `Persona: ${persona}\nUser asked: "${lastUserMessage}"\nAdvisor replied: "${lastAssistantReply.slice(0, 800)}"\nGenerate 3 short, intriguing first-person follow-up prompts (6-11 words each) the user can click next to continue this IT advisory story.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '[]').trim());
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .slice(0, 3);
    }
    return [];
  } catch {
    return [
      'Show me the step-by-step rollout timeline',
      'Which SLA tier fits this scenario best?',
      'How would Stechad staff engineers across Europe and Africa?',
    ];
  }
}
