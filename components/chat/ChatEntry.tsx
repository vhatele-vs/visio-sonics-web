"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, MessagesSquare, X } from "lucide-react";

import { chatChannels } from "@/lib/config/chat";

const channelIcons = {
  whatsapp: MessageCircle,
  messenger: MessagesSquare,
} as const;

export default function ChatEntry() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 60);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  if (!chatChannels.length) return null;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 print:hidden"
    >
      {open ? (
        <div
          id="chat-entry-panel"
          role="dialog"
          aria-label="Message Visio Sonics"
          className="absolute bottom-full right-0 mb-3 w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl border border-white/10 bg-background/95 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between px-3 pb-2 pt-2">
            <p className="text-[10px] uppercase tracking-[0.30em] text-[var(--vs-accent)]">
              Direct Message
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close message options"
              className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:text-white"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-1">
            {chatChannels.map((channel, index) => {
              const Icon = channelIcons[channel.id];
              return (
                <li key={channel.id}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05]"
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[var(--vs-accent)]"
                    />
                    <span>
                      <span className="block text-sm text-white">{channel.label}</span>
                      <span className="mt-0.5 block text-xs leading-5 text-muted">
                        {channel.hint}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="chat-entry-panel"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-background/80 px-5 py-3 text-[11px] uppercase tracking-[0.20em] text-white backdrop-blur-xl transition-colors duration-300 hover:border-[var(--vs-accent)] hover:text-[var(--vs-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--vs-background)]"
      >
        <MessageCircle size={16} aria-hidden="true" />
        Message
      </button>
    </div>
  );
}
