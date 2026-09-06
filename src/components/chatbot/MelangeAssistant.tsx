"use client";

import { MessageCircle, Minus, PencilLine, Send, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  buildAssistantWhatsAppMessage,
  getAssistantReply,
  initialQuickReplies,
  welcomeMessage,
} from "@/src/components/chatbot/assistant";
import type { ChatLead, ChatRole, ChatStage } from "@/src/components/chatbot/assistant";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

type UiMessage = {
  id: string;
  role: ChatRole;
  text: string;
  time: string;
};

function messageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function timestamp() {
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function makeMessage(role: ChatRole, text: string): UiMessage {
  return {
    id: messageId(),
    role,
    text,
    time: timestamp(),
  };
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value || "Not specified"}</strong>
    </div>
  );
}

export function MelangeAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>(() => [
    {
      id: "welcome-message",
      role: "assistant",
      text: welcomeMessage,
      time: "Now",
    },
  ]);
  const [input, setInput] = useState("");
  const [quickReplies, setQuickReplies] = useState(initialQuickReplies);
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState<ChatLead>({});
  const [stage, setStage] = useState<ChatStage>("need");
  const [showSummary, setShowSummary] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const transcript = useMemo(
    () => messages.map(({ role, text }) => ({ role, text })),
    [messages]
  );

  const whatsappHref = useMemo(
    () => buildWhatsAppLink(buildAssistantWhatsAppMessage(lead, transcript)),
    [lead, transcript]
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    scroller.scrollTo({
      top: scroller.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, showSummary]);

  function sendMessage(value = input) {
    const text = value.trim();
    if (!text || typing) return;

    const userMessage = makeMessage("user", text);
    const currentLead = lead;
    const currentStage = stage;

    setInput("");
    setQuickReplies([]);
    setShowSummary(false);
    setTyping(true);
    setMessages((current) => [...current, userMessage]);

    window.setTimeout(() => {
      const reply = getAssistantReply(text, {
        lead: currentLead,
        stage: currentStage,
      });

      setLead(reply.lead);
      setStage(reply.nextStage);
      setQuickReplies(reply.quickReplies ?? []);
      setShowSummary(Boolean(reply.showSummary));
      setTyping(false);
      setMessages((current) => [...current, makeMessage("assistant", reply.text)]);
    }, 520);
  }

  function onComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function editSummary() {
    setShowSummary(false);
    setStage("need");
    setQuickReplies(initialQuickReplies);
    setMessages((current) => [
      ...current,
      makeMessage("assistant", "Sure. Tell me what you would like to change, or choose the closest requirement type again."),
    ]);
    window.setTimeout(() => inputRef.current?.focus(), 80);
  }

  if (pathname === "/contact") return null;

  return (
    <div className={`melange-assistant-shell ${open ? "melange-assistant-open" : ""}`}>
      {!open ? (
        <button
          className="assistant-launcher"
          type="button"
          aria-label="Open MELANGE EDU Assistant"
          onClick={() => setOpen(true)}
        >
          <span>Need help? Chat</span>
          <MessageCircle aria-hidden="true" size={24} />
        </button>
      ) : (
        <section className="assistant-panel" role="dialog" aria-modal="false" aria-label="MELANGE EDU Assistant">
          <header className="assistant-header">
            <div className="assistant-brand">
              <Image src="/logo.jpeg" alt="" width={42} height={42} />
              <div>
                <strong>MELANGE EDU Assistant</strong>
                <span><i aria-hidden="true" /> How can we help?</span>
              </div>
            </div>
            <div className="assistant-window-actions">
              <button type="button" aria-label="Minimize assistant" onClick={() => setOpen(false)}>
                <Minus aria-hidden="true" size={18} />
              </button>
              <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>
                <X aria-hidden="true" size={18} />
              </button>
            </div>
          </header>

          <div className="assistant-messages" ref={scrollRef} aria-live="polite">
            {messages.map((message) => (
              <article className={`assistant-message assistant-message-${message.role}`} key={message.id}>
                <p>{message.text}</p>
                <time>{message.time}</time>
              </article>
            ))}
            {typing ? (
              <div className="assistant-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            ) : null}
            {showSummary ? (
              <div className="assistant-summary">
                <p>Here&apos;s what I understood</p>
                <SummaryRow label="Academic Level" value={lead.academicLevel} />
                <SummaryRow label="Subject" value={lead.subject} />
                <SummaryRow label="Support" value={lead.supportNeeded} />
                <SummaryRow label="Deadline" value={lead.deadline} />
                <SummaryRow label="Requirement" value={lead.requirement} />
                <div className="assistant-summary-actions">
                  <button type="button" onClick={editSummary}>
                    <PencilLine aria-hidden="true" size={15} />
                    Edit
                  </button>
                  <a href={whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden="true" size={15} />
                    Continue on WhatsApp
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          {quickReplies.length > 0 ? (
            <div className="assistant-quick-replies" aria-label="Suggested replies">
              {quickReplies.map((reply) => (
                <button
                  type="button"
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  disabled={typing}
                >
                  {reply}
                </button>
              ))}
            </div>
          ) : null}

          <form
            className="assistant-composer"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              ref={inputRef}
              aria-label="Message MELANGE EDU Assistant"
              value={input}
              rows={2}
              placeholder="Type your requirement..."
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onComposerKeyDown}
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}>
              <Send aria-hidden="true" size={18} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
