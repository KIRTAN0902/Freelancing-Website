import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config';

export function TopBar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40);
    if (latest < 240) {
      setActiveHref(null);
    }
  });

  useEffect(() => {
    const sectionIds = siteConfig.nav.links
      .map((link) => link.href.replace(/^#/, ''))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0, 0.2, 0.5, 0.8],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const indicatorHref = hoveredHref ?? activeHref;

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveHref(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex flex-col items-center px-4">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative flex items-center gap-2 rounded-full border py-1.5 pl-5 pr-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_-12px_rgba(0,0,0,0.85)] transition-[background-color,border-color,gap] duration-200 ${
          scrolled
            ? 'border-white/[0.12] bg-[#09090C]/88 sm:gap-4'
            : 'border-white/[0.08] bg-[#0C0C10]/75 sm:gap-6'
        }`}
      >
        {/* Centered crimson-tinted top specular rim sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[rgba(248,113,113,0.35)] to-transparent"
        />

        {/* Left Brand Anchor */}
        <a
          href="#"
          onClick={handleBrandClick}
          className="flex shrink-0 items-center gap-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-zinc-100 transition-colors hover:text-white"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span>{siteConfig.brand.name}</span>
        </a>

        {/* Hairline Divider */}
        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-white/[0.08] sm:block"
        />

        {/* Center Links with Framer Motion Sliding Pill */}
        <div
          className="hidden items-center gap-0.5 sm:flex"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {siteConfig.nav.links.map((link) => {
            const isHighlighted = indicatorHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onFocus={() => setHoveredHref(link.href)}
                onBlur={() => setHoveredHref(null)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isHighlighted
                    ? 'text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="capsule-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-white/[0.06] bg-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right Concentric CTA Pill + Mobile Menu Button */}
        <div className="flex items-center gap-1.5">
          <a
            href={siteConfig.nav.ctaHref}
            onClick={() => setMobileOpen(false)}
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FAFAFA] px-3.5 py-2 text-[12.5px] font-medium text-[#09090B] transition-all hover:bg-white sm:px-4 sm:text-[13px]"
          >
            <span>{siteConfig.nav.ctaLabel}</span>
            <ArrowRight
              className="h-[13px] w-[13px] transition-transform duration-150 group-hover:translate-x-[2px]"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-capsule-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-white sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dark Glass Popover */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-capsule-menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mt-2.5 w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D11]/95 p-1.5 backdrop-blur-xl shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] sm:hidden"
          >
            <div className="flex flex-col">
              {siteConfig.nav.links.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-zinc-100'
                        : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
