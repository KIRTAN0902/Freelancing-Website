import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { buildMailtoHref, siteConfig } from '../config';

export function ContactFooter() {
  const { footer, contact, brand } = siteConfig;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <footer id={footer.id} className="scroll-mt-14 border-t border-[#1A1A20]">
      <div className="relative overflow-hidden">
        {/* Subtle Warm Crimson Ambient Glow */}
        <div
          aria-hidden="true"
          className="footer-ambient-glow pointer-events-none absolute inset-0 z-0"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[760px] rounded-[12px] border border-[#24242C] bg-[#0D0D10]/90 px-6 py-12 text-center backdrop-blur-sm sm:px-12 sm:py-14">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              {footer.eyebrow}
            </p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#FAFAFA]">
              {footer.headline}
            </h2>

            <p className="mx-auto mt-3.5 max-w-md text-[15px] text-[#A1A1AA]">
              {footer.subline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildMailtoHref(contact.defaultSubject, contact.defaultBody)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#FAFAFA] px-5 text-[14px] font-medium text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E4E4E7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{footer.emailCtaLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 min-w-[132px] cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#27272A] bg-[#09090B]/80 px-4 text-[14px] font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#52525B]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2 text-[#34D399]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{footer.copiedLabel}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                      <span>{footer.copyEmailLabel}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? `Email ${contact.email} copied to clipboard.` : ''}
              </span>
            </div>

            <p className="mt-4 font-mono text-[11px] leading-[1.6] tracking-[0.02em] text-[#71717A]">
              {footer.expectationLine}
            </p>

            {/* Clean Footer Links (Site 1 ONLY) */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#1D1D23] pt-6 font-mono text-[12px] text-[#A1A1AA]">
              <a
                href={buildMailtoHref(contact.defaultSubject, contact.defaultBody)}
                className="transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                Email
              </a>
              <span aria-hidden="true" className="text-[#27272E]">
                ·
              </span>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#27272E]">
                ·
              </span>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#16161C]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-2 px-5 py-6 font-mono text-[11px] text-[#71717A] sm:flex-row sm:px-8">
          <span>{brand.copyright}</span>
          <span>{brand.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
