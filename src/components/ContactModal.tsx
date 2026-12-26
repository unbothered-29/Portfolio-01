import React, { useState, useEffect } from "react";
import { X, Copy, Check, Send, Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { SOCIAL_LINKS } from "../data/portfolioData";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<"idle" | "sent" | "mailto">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string>("");
  const [savedMessageText, setSavedMessageText] = useState<string>("");

  const emailAddress = "chauhanjessicaa27@gmail.com";
  const formEndpoint = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      setSubmitMode("idle");
      setSubmitError(null);
      setCopiedMessage(false);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleCopyMessage = async () => {
    if (!savedMessageText) return;
    try {
      await navigator.clipboard.writeText(savedMessageText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2400);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email || !message) return;

    setSubmitError(null);

    if (formEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) {
          throw new Error("Delivery failed");
        }
        setSubmitMode("sent");
        setFormState({ name: "", email: "", message: "" });
      } catch {
        setSubmitError("Could not send directly. You can try again or email me directly above.");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const subject = `Portfolio Inquiry from ${name}`;
    const bodyText = `Hi Jessicaa,\n\n${message}\n\nBest,\n${name}\n${email}`;
    const href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    setSavedMessageText(`Subject: ${subject}\n\n${bodyText}`);
    setMailtoUrl(href);
    setSubmitMode("mailto");

    // Trigger default mail app via anchor click to avoid popup/iframe issues
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/30 dark:bg-black/70 backdrop-blur-[16px] animate-in fade-in duration-200"
    >
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div
        className="relative z-10 w-full max-w-lg rounded-[32px] bg-[#FAFAFA]/95 dark:bg-[#12101D]/[0.95] backdrop-blur-[32px] border border-[#D6CBFF] dark:border-white/15 shadow-[0_24px_80px_rgba(24,15,46,0.18)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-6 sm:p-10 animate-in zoom-in-95 duration-200 text-[#34154E] dark:text-[#F5F3FA] font-sora"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 font-sora">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#583C7E]/75 dark:text-[#A19BAE]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>Direct Inquiry</span>
            </div>
            <h3
              id="contact-modal-title"
              className="mt-2 font-fraunces text-2xl sm:text-3xl font-bold tracking-tight text-[#34154E] dark:text-[#F5F3FA]"
            >
              Let's <span className="font-fraunces italic font-normal text-[#583C7E] dark:text-[#C4B5FD]">talk.</span>
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full bg-[#34154E]/[0.05] dark:bg-white/10 hover:bg-[#34154E]/[0.1] dark:hover:bg-white/20 text-[#34154E] dark:text-[#F5F3FA] transition-colors focus-visible:outline-none cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.8]" />
          </button>
        </div>

        {/* Quick Email Copy Capsule */}
        <div className="mt-4 p-4 rounded-[20px] bg-white/60 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 truncate">
            <div className="w-8 h-8 rounded-full bg-[#18171C] dark:bg-[#8B5CF6] text-white flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#77747E] dark:text-[#A19BAE] block">
                Direct Email
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#18171C] dark:text-[#F5F3FA] truncate block">
                {emailAddress}
              </span>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#18171C] dark:text-[#F5F3FA] bg-white dark:bg-white/10 border border-black/10 dark:border-white/15 hover:border-black/25 dark:hover:border-white/30 transition-all active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#77747E] dark:text-[#A19BAE]" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Message Form or Confirmation State */}
        {submitMode === "sent" ? (
          <div className="mt-6 p-6 rounded-[24px] bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center animate-in fade-in">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto mb-3">
              <Check className="w-5 h-5 stroke-[2]" />
            </div>
            <h4 className="text-base font-medium text-[#18171C] dark:text-[#F5F3FA]">
              Message sent
            </h4>
            <p className="mt-1.5 text-xs text-[#77747E] dark:text-[#A19BAE]">
              Thank you for reaching out. I'll get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmitMode("idle")}
              className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#18171C] dark:text-[#A78BFA] hover:underline cursor-pointer"
            >
              Send another note
            </button>
          </div>
        ) : submitMode === "mailto" ? (
          <div className="mt-6 p-6 rounded-[24px] bg-white/75 dark:bg-white/[0.05] border border-[#D6CBFF] dark:border-white/15 text-center animate-in fade-in">
            <div className="w-10 h-10 rounded-full bg-[#34154E]/10 dark:bg-[#8B5CF6]/20 text-[#34154E] dark:text-[#C4B5FD] flex items-center justify-center mx-auto mb-3">
              <Mail className="w-5 h-5 stroke-[1.8]" />
            </div>
            <h4 className="text-base font-medium text-[#18171C] dark:text-[#F5F3FA]">
              Ready in your email app
            </h4>
            <p className="mt-1.5 text-xs text-[#58506E] dark:text-[#A19BAE] leading-relaxed">
              Hit send in your email app to deliver your message straight to my inbox. If nothing opened, use the buttons below.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18171C] dark:bg-[#8B5CF6] text-white text-xs font-medium hover:bg-black dark:hover:bg-[#7C3AED] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Email App</span>
              </a>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-white/10 border border-black/10 dark:border-white/15 text-xs font-medium text-[#18171C] dark:text-[#F5F3FA] hover:border-black/25 dark:hover:border-white/30 transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSubmitMode("idle")}
              className="mt-4 block mx-auto text-xs font-semibold uppercase tracking-wider text-[#583C7E] dark:text-[#C4B5FD] hover:underline cursor-pointer"
            >
              Edit message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="inquiry-name"
                className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#77747E] dark:text-[#A19BAE] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="Ada Lovelace"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.05] border border-black/10 dark:border-white/12 text-sm text-[#18171C] dark:text-[#F5F3FA] placeholder:text-[#77747E]/60 dark:placeholder:text-[#A19BAE]/50 focus:bg-white dark:focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#A98BFF]/40 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#77747E] dark:text-[#A19BAE] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                placeholder="name@studio.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.05] border border-black/10 dark:border-white/12 text-sm text-[#18171C] dark:text-[#F5F3FA] placeholder:text-[#77747E]/60 dark:placeholder:text-[#A19BAE]/50 focus:bg-white dark:focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#A98BFF]/40 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#77747E] dark:text-[#A19BAE] mb-1.5"
              >
                Project Scope / Message
              </label>
              <textarea
                id="inquiry-message"
                rows={3}
                required
                placeholder="Tell me a bit about your timeline, vision, or idea..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.05] border border-black/10 dark:border-white/12 text-sm text-[#18171C] dark:text-[#F5F3FA] placeholder:text-[#77747E]/60 dark:placeholder:text-[#A19BAE]/50 focus:bg-white dark:focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#A98BFF]/40 transition-all resize-none"
              />
            </div>

            {submitError && (
              <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#18171C] dark:bg-[#8B5CF6] text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-black dark:hover:bg-[#7C3AED] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <span>{formEndpoint ? "Send Message" : "Compose & Send Email"}</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Social Links Bar */}
        <div className="mt-8 pt-6 border-t border-black/8 dark:border-white/10 flex items-center justify-between text-xs text-[#77747E] dark:text-[#A19BAE]">
          <span>Follow along</span>
          <div className="flex gap-4">
            {SOCIAL_LINKS.filter(s => s.name !== "Email").slice(0, 3).map((link, i) => {
              const Icon =
                link.name === "GitHub"
                  ? FaGithub
                  : link.name === "LinkedIn"
                  ? FaLinkedin
                  : link.name === "Instagram"
                  ? FaInstagram
                  : null;
              return (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#18171C] dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
