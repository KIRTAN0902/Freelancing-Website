import { siteConfig, type CapabilityIconId } from '../config';

const EDGE_FADE_MASK = {
  maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
} as const;

function MarqueeTechIcon({
  icon,
  className,
}: {
  icon: CapabilityIconId;
  className: string;
}) {
  switch (icon) {
    case 'bot':
      // Custom AI Pipelines
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3v3M12 18v3M3 12h3M18 12h3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <rect
            x="6.5"
            y="6.5"
            width="11"
            height="11"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );

    case 'workflow':
      // Multi-Agent Orchestration
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M8.5 6h7M7.3 8.2l3.4 7.4M16.7 8.2l-3.4 7.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cpu':
      // FastAPI & Python
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M12.9 6.2 7.8 13h3.9l-.6 4.8 5.1-6.8h-3.9l.6-4.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'database':
      // Supabase & Postgres
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M13.7 21.6c-.5.6-1.5.3-1.5-.5v-7.3h8c.9 0 1.3 1 .7 1.7l-7.2 6.1Z" />
          <path
            d="M10.3 2.4c.5-.6 1.5-.3 1.5.5v7.3h-8c-.9 0-1.3-1-.7-1.7l7.2-6.1Z"
            opacity="0.78"
          />
        </svg>
      );

    case 'creditCard':
      // Stripe Billing Cores
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="3"
            y="5.5"
            width="18"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M3 10h18" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M7 14.5h4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'code':
      // React & TypeScript
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'plug':
      // MCP & Tool Integrations
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 3v5M15 3v5M6.5 8h11v2.5a5.5 5.5 0 0 1-11 0V8ZM12 16v5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'zap':
      // Vercel & Docker Deploys
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 4.5 21 19.5H3L12 4.5Z" />
        </svg>
      );
  }
}

export function CapabilityMarquee() {
  const items = siteConfig.marquee;

  return (
    <div
      aria-label="Core engineering capabilities"
      className="marquee-container relative overflow-hidden border-y border-[#1A1A20] bg-[#0A0A0D]/70 py-3.5"
    >
      <div style={EDGE_FADE_MASK} className="overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((duplicateIndex) => (
            <div
              key={duplicateIndex}
              aria-hidden={duplicateIndex === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {items.map((item, idx) => {
                const isCrimson = idx % 2 === 0;

                return (
                  <div
                    key={`${duplicateIndex}-${item.label}`}
                    className="flex items-center gap-8"
                  >
                    <div className="group flex cursor-default items-center gap-3 whitespace-nowrap">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.12] bg-white/[0.04] transition-all duration-200 group-hover:scale-105 group-hover:border-white/25 ${
                          isCrimson
                            ? 'shadow-[0_0_14px_rgba(239,68,68,0.28)] group-hover:shadow-[0_0_18px_rgba(239,68,68,0.48)]'
                            : 'shadow-[0_0_14px_rgba(16,185,129,0.28)] group-hover:shadow-[0_0_18px_rgba(16,185,129,0.48)]'
                        }`}
                      >
                        <MarqueeTechIcon
                          icon={item.icon}
                          className={`h-[17px] w-[17px] text-[#FAFAFA] transition-all duration-200 ${
                            isCrimson
                              ? 'drop-shadow-[0_0_8px_rgba(248,113,113,0.75)] group-hover:drop-shadow-[0_0_12px_rgba(248,113,113,0.95)]'
                              : 'drop-shadow-[0_0_8px_rgba(52,211,153,0.75)] group-hover:drop-shadow-[0_0_12px_rgba(52,211,153,0.95)]'
                          }`}
                        />
                      </span>

                      <span className="font-mono text-[12px] font-medium tracking-[0.14em] text-[#E4E4E7] [text-shadow:0_0_14px_rgba(255,255,255,0.22)] transition-colors duration-200 group-hover:text-white">
                        {item.label}
                      </span>
                    </div>

                    {/* Glowing Separator Node */}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isCrimson
                          ? 'bg-red-400/90 shadow-[0_0_8px_rgba(248,113,113,0.9)]'
                          : 'bg-emerald-400/90 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
