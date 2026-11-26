import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Bot,
  Compass,
  RotateCcw,
  Send,
  Shield,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CASE_STUDIES, SECTORS, SERVICES } from '../data/stechadData';

type AdvisorPersonaId = 'architect' | 'security' | 'delivery';
type AdvisorSpeedMode = 'fast';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  persona: AdvisorPersonaId;
  error?: boolean;
}

const STORAGE_KEY = 'stechad_story_advisor_v1';

const PERSONAS: {
  id: AdvisorPersonaId;
  label: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  starters: string[];
}[] = [
  {
    id: 'architect',
    label: 'Solutions Architect',
    subtitle: 'Story-driven IT diagnostics',
    icon: Compass,
    starters: [
      'Walk me through a 48-hour multi-branch network rescue across London and Lagos.',
      'Our distributed offices have slow systems and fragmented vendors. Build me a roadmap story.',
      'How do Stechad’s cloud and backup practices prevent silent downtime?',
    ],
  },
  {
    id: 'security',
    label: 'Security Commander',
    subtitle: 'Zero-Trust & compliance drills',
    icon: Shield,
    starters: [
      'Take me inside a simulated ransomware containment & immutable backup failover.',
      'We operate in healthcare across UK and Nigeria — map our GDPR & NDPR posture.',
      'How does Stechad harden hybrid cloud workloads without slowing engineers down?',
    ],
  },
  {
    id: 'delivery',
    label: 'Cross-Border Delivery',
    subtitle: 'Europe & Africa L1–L3 teams',
    icon: Users,
    starters: [
      'Compare hiring 5 full-time engineers vs. Stechad L1–L3 outstaffing in Europe & Africa.',
      'Walk me through a same-day 4-hour hardware break/fix dispatch scenario.',
      'We are opening two regional branches next quarter — how does Stechad staff and procure IT?',
    ],
  },
];

function renderFormattedInline(text: string): React.ReactNode[] {
  // Parse markdown links [label](/path) and **bold** inline safely
  const tokens: React.ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const label = linkMatch[1];
        const rawHref = linkMatch[2].trim();
        const isInternal = rawHref.startsWith('/');
        if (isInternal) {
          tokens.push(
            <Link
              key={`${match.index}-${rawHref}`}
              to={rawHref}
              className="mx-0.5 inline-flex items-center gap-1 rounded-md border border-[#8C0000]/25 bg-rose-50 px-2 py-0.5 text-xs font-semibold text-[#8C0000] transition-colors hover:border-[#8C0000] hover:bg-[#8C0000] hover:text-white"
            >
              <span>{label}</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          );
        } else {
          tokens.push(
            <span key={`${match.index}-txt`} className="font-semibold text-[#8C0000]">
              {label}
            </span>
          );
        }
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={`${match.index}-b`} className="font-bold text-[#16181D]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

function FormattedAdvisorText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);

  return (
    <div className="space-y-2.5 text-[13px] leading-relaxed text-slate-700">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isBulletBlock = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l.trim()));
        if (isBulletBlock) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#8C0000]" />
                  <span>{renderFormattedInline(line.trim().replace(/^[-*•]\s+/, ''))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {renderFormattedInline(line)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export const StechadAiAdvisor: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [persona, setPersona] = useState<AdvisorPersonaId>('architect');
  const speedMode: AdvisorSpeedMode = 'fast';
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage access issues
    }
    return [];
  });

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // ignore storage access issues
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, streaming]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const pageAwarePrompt = useMemo(() => {
    const serviceMatch = SERVICES.find((s) => pathname === `/services/${s.slug}` || pathname === s.legacyPath);
    if (serviceMatch) {
      return `Tell me a realistic client story showing how Stechad delivers ${serviceMatch.title} in practice.`;
    }
    const sectorMatch = SECTORS.find((sec) => pathname === `/it-sectors/${sec.slug}` || pathname === sec.legacyPath);
    if (sectorMatch) {
      return `Walk me through common IT risks in ${sectorMatch.title} and how Stechad solves them.`;
    }
    const caseMatch = CASE_STUDIES.find((c) => pathname === `/case-studies/${c.slug}` || pathname === c.legacyPath);
    if (caseMatch) {
      return `Break down the architecture behind the ${caseMatch.sectorTitle} case study and how it applies to us.`;
    }
    if (pathname === '/sales') {
      return 'Give me an interactive walkthrough of hidden IT financial pitfalls our organization might be missing.';
    }
    return null;
  }, [pathname]);

  const activePersona = PERSONAS.find((p) => p.id === persona) || PERSONAS[0];

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || streaming) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: 'user',
      text: trimmed,
      persona,
    };
    const modelMsgId = `${Date.now()}-m`;
    const placeholderModel: ChatMessage = {
      id: modelMsgId,
      role: 'model',
      text: '',
      persona,
    };

    const priorHistory = messages
      .filter((m) => !m.error && m.text.trim().length > 0)
      .slice(-14)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, placeholderModel]);
    setInput('');
    setSuggestions([]);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
          persona,
          speedMode,
          currentPath: pathname,
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        let errorText = 'Unable to connect to the IT Advisory Assistant.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) errorText = errJson.error;
        } catch {
          // ignore JSON parse failure
        }
        setMessages((prev) =>
          prev.map((m) => (m.id === modelMsgId ? { ...m, text: errorText, error: true } : m))
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split('\n\n');
        buffer = parts.pop() || '';

        for (const part of parts) {
          const line = part
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          try {
            const evt = JSON.parse(line.slice(6)) as {
              type?: string;
              text?: string;
              suggestions?: string[];
              error?: string;
            };
            if (evt.type === 'chunk' && evt.text) {
              setMessages((prev) =>
                prev.map((m) => (m.id === modelMsgId ? { ...m, text: m.text + evt.text } : m))
              );
            } else if (evt.type === 'done' && Array.isArray(evt.suggestions)) {
              setSuggestions(evt.suggestions);
            } else if (evt.type === 'error') {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === modelMsgId
                    ? { ...m, text: evt.error || 'Advisory response interrupted.', error: true }
                    : m
                )
              );
            }
          } catch {
            // ignore malformed chunk
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === modelMsgId
              ? { ...m, text: 'Connection interrupted while streaming response. Please try again.', error: true }
              : m
          )
        );
      }
    } finally {
      abortRef.current = null;
      setStreaming(false);
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setStreaming(false);
    setMessages([]);
    setSuggestions([]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            window.setTimeout(() => textareaRef.current?.focus(), 80);
          }}
          title="Lulo AI — Stechad IT Advisor"
          aria-label="Open Lulo AI Advisor"
          className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border border-[#C8102E]/50 bg-[#8C0000] text-white shadow-2xl transition-all hover:-translate-y-0.5 hover:bg-[#700000]"
        >
          <Bot className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
          <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-md border border-white/40 bg-[#16181D] text-rose-200 shadow-sm"
          >
            <Sparkles className="h-3 w-3" />
          </span>
        </button>
      ) : (
        <section
          aria-label="Stechad IT Story Advisor"
          className="flex h-[min(640px,calc(100vh-3rem))] w-[min(430px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl"
        >
          {/* Crimson Header */}
          <header className="shrink-0 bg-gradient-to-r from-[#720000] via-[#8C0000] to-[#A60A1E] px-4 py-3.5 text-white">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/12">
                  <Sparkles className="h-4.5 w-4.5 text-white" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold tracking-tight text-white">
                    Lulo Ai
                  </h2>
                  <p className="text-[11px] text-rose-100/90">
                    {`Stechad's Scenario-led IT architect & delivery guidance`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    title="Clear chat"
                    aria-label="Clear chat"
                    className="cursor-pointer rounded-md p-1.5 text-rose-100 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Advisor"
                  className="cursor-pointer rounded-md p-1.5 text-rose-100 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Persona Role Switcher */}
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {PERSONAS.map((p) => {
                const Icon = p.icon;
                const active = persona === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPersona(p.id)}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-white text-[#8C0000] shadow-sm'
                        : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{p.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </header>

          {/* Sub-bar: Role Description + Story vs Quick Mode Toggle */}

          {/* Scrollable Multi-Turn Conversation Thread */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#FAF8F8] px-4 py-4">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                  <p className="text-xs font-bold tracking-wider text-[#8C0000] uppercase">
                    Begin an Interactive Scenario
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">
                    Tell me about your infrastructure, team footprint, or IT bottleneck. I will walk you through how
                    Stechad engineers across Europe and Africa solve it in the field—with tailored service links along
                    the way.
                  </p>
                </div>

                {pageAwarePrompt && (
                  <button
                    type="button"
                    onClick={() => sendMessage(pageAwarePrompt)}
                    className="w-full cursor-pointer rounded-xl border border-[#8C0000]/30 bg-rose-50/80 p-3 text-left text-xs font-semibold text-[#8C0000] transition-colors hover:border-[#8C0000] hover:bg-rose-50"
                  >
                    <span className="block text-[10px] tracking-wider uppercase opacity-80">
                      For This Page
                    </span>
                    <span className="mt-0.5 block leading-snug">{pageAwarePrompt}</span>
                  </button>
                )}

                <div className="space-y-2">
                  <p className="px-0.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    Suggested {activePersona.label} Scenarios
                  </p>
                  {activePersona.starters.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => sendMessage(starter)}
                      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white p-3 text-left text-xs font-medium leading-snug text-slate-700 shadow-xs transition-all hover:border-[#8C0000] hover:text-[#16181D]"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const msgPersona = PERSONAS.find((p) => p.id === msg.persona) || PERSONAS[0];
                  return (
                    <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[88%] rounded-xl px-3.5 py-2.5 shadow-xs ${
                          isUser
                            ? 'bg-[#8C0000] text-[13px] leading-relaxed text-white'
                            : msg.error
                              ? 'border border-amber-300 bg-amber-50 text-xs text-amber-950'
                              : 'border border-slate-200 bg-white'
                        }`}
                      >
                        {!isUser && !msg.error && (
                          <p className="mb-1 text-[10px] font-bold tracking-wider text-[#8C0000] uppercase">
                            {msgPersona.label}
                          </p>
                        )}
                        {isUser ? (
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        ) : msg.text.length === 0 && streaming ? (
                          <div className="flex items-center gap-1.5 py-1 text-xs text-slate-500">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8C0000]" />
                            <span>Thinking…</span>
                          </div>
                        ) : (
                          <FormattedAdvisorText text={msg.text} />
                        )}
                      </div>
                    </div>
                  );
                })}

                {!streaming && suggestions.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                      Continue the Conversation
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => sendMessage(sug)}
                          className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-[#16181D] transition-colors hover:border-[#8C0000] hover:bg-rose-50/50 hover:text-[#8C0000]"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </>
            )}
          </div>

          {/* Input Bar + Direct Consultation CTA */}
          <footer className="shrink-0 border-t border-slate-200 bg-white p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-end gap-2"
            >
              <textarea
                ref={textareaRef}
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Ask Stechad's ${activePersona.label}...`}
                className="max-h-24 min-h-[44px] flex-1 resize-none rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#16181D] outline-none focus:border-[#8C0000] focus:bg-white"
              />
              <button
                type="submit"
                disabled={streaming || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#8C0000] text-white transition-colors hover:bg-[#6E0000] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
              <span>London HQ · Abuja Hub</span>
              <Link
                to="/consultation"
                className="font-semibold text-[#8C0000] hover:underline"
              >
                Book a Live Call →
              </Link>
            </div>
          </footer>
        </section>
      )}
    </div>
  );
};
