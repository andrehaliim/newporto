"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Check, Copy, Pencil, Send, X } from "lucide-react";
import { company, profile } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";

// The band is dark in both themes, so the underline uses the dark theme's coral
// (the light theme's #aa2d00 is too dim on it).
const BAND_CORAL = "#ff7a4d";

const EASE = "motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

// Hidden start states for the entry animation; inView clears them once.
const HIDDEN = {
  up: "motion-safe:opacity-0 motion-safe:translate-y-6",
  fade: "motion-safe:opacity-0",
  draw: "motion-safe:scale-x-0",
};

// Entry timeline (seconds): the email rises, then its coral underline draws,
// then the actions and the socials row follow.
const DELAY = {
  label: 0,
  heading: 0.1,
  email: 0.18,
  underline: 0.6,
  copy: 1.1,
  actions: 1.15,
  rule: 1.25,
  socials: 1.35,
  socialStagger: 0.08,
};

const SOCIALS = [
  { name: "github", href: profile.socials.github },
  { name: "linkedin", href: profile.socials.linkedin },
  { name: "instagram", href: profile.socials.instagram },
  { name: "spotify", href: profile.socials.spotify },
];

const COPIED_RESET_MS = 2000;

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const revealRef = useRef<HTMLDivElement>(null);
  const inView = useInView(revealRef, { once: true, margin: "0px 0px -80px 0px" });
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const reveal = (kind: keyof typeof HIDDEN, duration = "motion-safe:duration-700") => {
    const property =
      kind === "draw" ? "motion-safe:transition-[scale]" : "motion-safe:transition-[opacity,translate]";
    return `${property} ${duration} ${EASE} ${inView ? "" : HIDDEN[kind]}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(company.email);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch (err) {
      // Clipboard can be blocked (permissions, insecure context); the address
      // is still on screen and clickable, so only log it.
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");

      setTimeout(() => {
        setIsOpen(false);
        setStatus("idle");
      }, 2500);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="border-t border-border">
      {/* Signature dark CTA band */}
      <div className="bg-surface-dark text-white px-6 py-24">
        <div ref={revealRef} className="mx-auto max-w-5xl">
          <div className={reveal("up")} style={{ transitionDelay: `${DELAY.label}s` }}>
            <SectionLabel index="05" name="contact" light={true} />
          </div>

          <h2
            className={`mt-8 text-[14px] sm:text-[16px] text-white/60 ${reveal("fade")}`}
            style={{ transitionDelay: `${DELAY.heading}s` }}
          >
            Have a project or a role in mind?
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${company.email}`}
              className="group relative inline-block pb-1.5 font-sans text-[22px] sm:text-[40px] leading-[1.15] tracking-[-0.02em] text-white break-all"
            >
              <span
                className={`inline-block ${reveal("up")}`}
                style={{ transitionDelay: `${DELAY.email}s` }}
              >
                {company.email}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left ${reveal("draw", "motion-safe:duration-[900ms]")}`}
                style={{ backgroundColor: BAND_CORAL, transitionDelay: `${DELAY.underline}s` }}
              />
            </a>

            {/* Reveal on a wrapper so its delay doesn't slow the button's hover */}
            <span className={reveal("fade")} style={{ transitionDelay: `${DELAY.copy}s` }}>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Email copied" : "Copy email address"}
                title={copied ? "Copied" : "Copy email"}
                className="inline-flex items-center justify-center rounded-[12px] border border-white/20 p-2.5 text-white/70 transition hover:border-white/50 hover:text-white"
              >
                {copied ? <Check size={16} className="text-[#39bf45]" /> : <Copy size={16} />}
              </button>
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            <div
              className={`grid transition-all duration-500 ease-in-out ${isOpen
                  ? "grid-rows-[1fr] opacity-100 mb-6 translate-y-0"
                  : "grid-rows-[0fr] opacity-0 pointer-events-none -translate-y-4"
                }`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col gap-4 pb-4 max-w-lg">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-mono text-xs text-white/50">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required={isOpen}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="h-11 rounded-[6px] border border-white/20 bg-white/10 px-4 py-2.5 text-white text-[14px] placeholder:text-white/30 focus:border-[#458fff] focus:outline-none transition font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-mono text-xs text-white/50">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required={isOpen}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="h-11 rounded-[6px] border border-white/20 bg-white/10 px-4 py-2.5 text-white text-[14px] placeholder:text-white/30 focus:border-[#458fff] focus:outline-none transition font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-mono text-xs text-white/50">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required={isOpen}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      rows={4}
                      className="rounded-[6px] border border-white/20 bg-white/10 px-4 py-2.5 text-white text-[14px] placeholder:text-white/30 focus:border-[#458fff] focus:outline-none transition font-sans resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap items-center ${reveal("up")}`}
              style={{ transitionDelay: `${DELAY.actions}s` }}
            >
              <button
                type={isOpen ? "submit" : "button"}
                disabled={status === "sending"}
                onClick={(e) => {
                  if (!isOpen) {
                    e.preventDefault();
                    setIsOpen(true);
                  }
                }}
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-[12px] bg-white text-surface-dark px-6 py-3.5 font-sans text-[16px] font-medium transition hover:bg-white/90 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {!isOpen ? (
                  <>
                    <Pencil size={16} /> Write a message
                  </>
                ) : (
                  <>
                    <Send size={16} /> {status === "sending" ? "Sending..." : "Send"}
                  </>
                )}
              </button>

              {isOpen && (
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-[12px] border border-white/20 px-6 py-3.5 text-white/70 font-sans text-[16px] font-medium transition hover:border-red-400 hover:text-red-400"
                >
                  <X size={16} /> Cancel
                </button>
              )}

              {isOpen && status === "sent" && (
                <span className="text-[14px] text-[#39bf45]">Message sent!</span>
              )}
              {isOpen && status === "error" && (
                <span className="text-[14px] text-red-400">Failed to send. Try again.</span>
              )}
            </div>
          </form>

          <div className="relative mt-12 pt-5">
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-px origin-left bg-white/10 ${reveal("draw", "motion-safe:duration-1000")}`}
              style={{ transitionDelay: `${DELAY.rule}s` }}
            />
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[13px]">
              {SOCIALS.map((social, index) => (
                <li
                  key={social.name}
                  className={reveal("fade")}
                  style={{ transitionDelay: `${DELAY.socials + index * DELAY.socialStagger}s` }}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 transition hover:text-white"
                  >
                    {social.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
