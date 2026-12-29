import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import { assistantPrompts, findProperties } from '../lib/assistant';
import { formatAED, priceSuffix } from '../lib/format';
import type { Property } from '../data/properties';

type Message = {
  role: 'user' | 'assistant';
  text: string;
  matches?: Property[];
};

const greeting: Message = {
  role: 'assistant',
  text: 'Good evening. Tell me the area, property type and budget you have in mind — I will match it against the current portfolio.',
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const result = findProperties(trimmed);
    setMessages((current) => [
      ...current,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: result.text, matches: result.matches },
    ]);
    setDraft('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 right-5 z-40 items-center gap-2.5 rounded-full border border-white/15 bg-navy py-2.5 pl-3.5 pr-5 text-[12.5px] font-medium text-white shadow-lift transition-all duration-300 hover:bg-navy-deep sm:bottom-6 sm:right-6 ${
          open ? 'pointer-events-none hidden' : 'flex'
        }`}
        aria-label="Open the AI property assistant"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/20 text-gold">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
        </span>
        AI Property Assistant
      </button>

      {open ? (
        <div
          className="fixed bottom-4 right-4 z-50 flex h-[560px] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[382px] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-float animate-scale-in sm:bottom-6 sm:right-6"
          role="dialog"
          aria-label="AI property assistant"
        >
          <div className="flex items-start justify-between gap-3 bg-navy px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-gold">
                <Sparkles className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[12.5px] font-medium">Property Assistant</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-white/45">
                  Inventory matching
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto bg-ivory/60 p-3.5">
            {messages.map((message, index) =>
              message.role === 'user' ? (
                <div key={index} className="flex justify-end">
                  <p className="max-w-[85%] rounded-xl rounded-br-sm bg-navy px-3 py-2 text-[12px] leading-relaxed text-white">
                    {message.text}
                  </p>
                </div>
              ) : (
                <div key={index} className="space-y-2.5">
                  <p className="max-w-[92%] rounded-xl rounded-bl-sm border border-line bg-white px-3 py-2 text-[12px] leading-relaxed text-ink/80">
                    {message.text}
                  </p>
                  {message.matches?.length ? (
                    <div className="space-y-2">
                      {message.matches.map((property) => (
                        <Link
                          key={property.id}
                          to={`/properties/${property.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg border border-line bg-white p-2 transition-all duration-300 hover:border-navy/20 hover:shadow-card"
                        >
                          <img
                            src={property.image}
                            alt=""
                            className="h-10 w-12 shrink-0 rounded object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[11.5px] font-medium text-navy">
                              {property.title}
                            </span>
                            <span className="mt-0.5 block truncate text-[10.5px] text-muted">
                              {property.location} · {formatAED(property.price)}
                              {priceSuffix(property)}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ),
            )}

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {assistantPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => ask(prompt)}
                    className="rounded-full border border-line bg-white px-2.5 py-1.5 text-left text-[10.5px] text-navy transition-colors duration-200 hover:border-navy/25 hover:bg-ivory"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
            className="border-t border-line bg-white p-2.5"
          >
            <div className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-1.5 focus-within:border-navy/30">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Apartment in Dubai Marina under 3M"
                aria-label="Your property brief"
                className="min-w-0 flex-1 bg-transparent py-1 text-[12px] text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send brief"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-navy text-white transition-colors hover:bg-navy-deep disabled:opacity-40"
                disabled={!draft.trim()}
              >
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
            <p className="mt-1.5 text-center text-[9px] text-muted">
              Matches our curated inventory · not a generative AI service
            </p>
          </form>
        </div>
      ) : null}
    </>
  );
}
