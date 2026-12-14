import { useEffect, useState, type KeyboardEvent, type PointerEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
  Unlock,
  Webhook,
} from 'lucide-react';
import { siteConfig, type DiagnosticVisualId } from '../config';

const BASE_GRID_STYLE = {
  backgroundImage:
    'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
  backgroundSize: '36px 36px',
  maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 100%)',
  WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 100%)',
} as const;

const REVEAL_GRID_BG = {
  backgroundImage:
    'linear-gradient(to right, rgba(248,113,113,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,113,113,0.14) 1px, transparent 1px)',
  backgroundSize: '36px 36px',
} as const;

const INNER_DOT_MATRIX_STYLE = {
  backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)',
  backgroundSize: '14px 14px',
} as const;

function AgentPipelineMicroVisual({ active }: { active: boolean }) {
  const nodes = [
    { label: 'Input', icon: Terminal },
    { label: 'Router', icon: Bot },
    { label: 'Guard', icon: ShieldCheck },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="relative flex w-full items-center justify-between px-1">
        <div
          className={`pointer-events-none absolute left-8 right-8 top-1/2 h-px -translate-y-1/2 transition-colors duration-300 ${
            active ? 'bg-[#10B981]/45' : 'bg-[#24242B]'
          }`}
        >
          <motion.span
            className={`absolute -top-[3px] h-[6px] w-[6px] rounded-full transition-colors duration-300 ${
              active
                ? 'bg-[#10B981] shadow-[0_0_10px_#10B981]'
                : 'bg-[#71717A]'
            }`}
            animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
            transition={{
              duration: active ? 1.25 : 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const isGuardrailNode = idx >= 1;
          return (
            <motion.div
              key={node.label}
              animate={{
                borderColor:
                  active && isGuardrailNode
                    ? 'rgba(16, 185, 129, 0.55)'
                    : active
                      ? 'rgba(16, 185, 129, 0.35)'
                      : 'rgba(38, 38, 46, 1)',
                backgroundColor:
                  active && isGuardrailNode
                    ? 'rgba(10, 28, 22, 0.95)'
                    : active
                      ? 'rgba(10, 22, 18, 0.9)'
                      : 'rgba(17, 17, 21, 0.95)',
              }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="relative z-10 flex w-[72px] flex-col items-center rounded-[7px] border py-2 text-center"
            >
              <Icon
                className={`h-3.5 w-3.5 transition-colors duration-200 ${
                  active ? 'text-[#34D399]' : 'text-[#A1A1AA]'
                }`}
              />
              <span
                className={`mt-1 font-mono text-[9px] transition-colors duration-200 ${
                  active ? 'text-[#ECFDF5]' : 'text-[#A1A1AA]'
                }`}
              >
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-200 ${
          active
            ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#34D399]'
            : 'border-white/[0.06] bg-white/[0.02] text-[#71717A]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
            active ? 'bg-[#10B981]' : 'bg-[#52525B]'
          }`}
        />
        {active ? 'DETERMINISTIC GATE: ACTIVE' : 'AGENT -> STRUCTURED DB'}
      </span>
    </div>
  );
}

function FullStackBackendMicroVisual({ active }: { active: boolean }) {
  const layers = [
    { name: 'React Client', tag: 'TSX', highlight: false },
    { name: 'FastAPI Core', tag: 'API', highlight: true },
    { name: 'Postgres', tag: 'DB', highlight: true },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between gap-1.5 px-1 py-0.5">
      <div className="relative flex flex-col gap-1.5">
        {/* Vertical flow line emphasizing API -> DB */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[17px] top-[14px] bottom-[14px] w-px bg-[#24242B]"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-[17px] top-[50%] bottom-[14px] w-px transition-colors duration-300 ${
            active ? 'bg-[#10B981]/75 shadow-[0_0_8px_#10B981]' : 'bg-[#24242B]'
          }`}
        >
          {active && (
            <motion.span
              className="absolute -left-[2.5px] h-[6px] w-[6px] rounded-full bg-[#34D399] shadow-[0_0_8px_#10B981]"
              animate={{ top: ['0%', '88%'], opacity: [0, 1, 0] }}
              transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>

        {layers.map((layer, idx) => (
          <motion.div
            key={layer.name}
            animate={{
              borderColor:
                active && layer.highlight
                  ? 'rgba(16, 185, 129, 0.42)'
                  : active
                    ? 'rgba(255, 255, 255, 0.14)'
                    : 'rgba(255, 255, 255, 0.08)',
              backgroundColor:
                active && layer.highlight
                  ? 'rgba(16, 185, 129, 0.09)'
                  : 'rgba(17, 17, 21, 0.85)',
            }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
            className="relative z-10 flex items-center justify-between rounded-[6px] border px-3 py-1 font-mono text-[10px]"
          >
            <span className="flex items-center gap-2 text-[#D4D4D8]">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                  active && layer.highlight
                    ? 'bg-[#10B981] shadow-[0_0_6px_#10B981]'
                    : active
                      ? 'bg-[#A1A1AA]'
                      : 'bg-[#52525B]'
                }`}
              />
              {layer.name}
            </span>
            <span
              className={`text-[9px] tracking-[0.08em] transition-colors duration-200 ${
                active && layer.highlight ? 'text-[#34D399]' : 'text-[#71717A]'
              }`}
            >
              {layer.tag}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] transition-colors duration-200 ${
            active
              ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#34D399]'
              : 'border-white/[0.06] bg-white/[0.02] text-[#71717A]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              active ? 'bg-[#10B981]' : 'bg-[#52525B]'
            }`}
          />
          {active ? 'STRICT TYPES · ZERO LEAKS' : 'API -> DB FLOW'}
        </span>
      </div>
    </div>
  );
}

function BillingAuthMicroVisual({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="relative flex w-full items-center justify-between px-2">
        <div
          className={`pointer-events-none absolute left-11 right-11 top-1/2 h-px -translate-y-1/2 transition-colors duration-300 ${
            active ? 'bg-[#10B981]/50' : 'bg-[#24242B]'
          }`}
        >
          <motion.span
            className={`absolute -top-[3px] h-[7px] w-[7px] rounded-full transition-colors duration-300 ${
              active
                ? 'bg-[#10B981] shadow-[0_0_10px_#10B981]'
                : 'bg-[#71717A]'
            }`}
            animate={{ left: ['0%', '92%'], opacity: [0, 1, 0] }}
            transition={{
              duration: active ? 1.1 : 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-[8px] border transition-colors duration-200 ${
            active
              ? 'border-[#10B981]/50 bg-[#0A1914] text-[#34D399]'
              : 'border-[#26262E] bg-[#111115] text-[#A1A1AA]'
          }`}
        >
          <Webhook className="h-4 w-4" />
        </div>

        <div
          className={`relative z-10 flex items-center gap-1.5 rounded-[8px] border px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.06em] transition-colors duration-200 ${
            active
              ? 'border-[#10B981]/55 bg-[#0A1914] text-[#34D399]'
              : 'border-[#26262E] bg-[#111115] text-[#A1A1AA]'
          }`}
        >
          <CheckCircle2
            className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
              active ? 'text-[#34D399]' : 'text-[#71717A]'
            }`}
          />
          <span>{active ? 'SESSION SYNCED' : 'SESSION'}</span>
        </div>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-200 ${
          active
            ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#34D399]'
            : 'border-white/[0.06] bg-white/[0.02] text-[#71717A]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
            active ? 'bg-[#10B981]' : 'bg-[#52525B]'
          }`}
        />
        {active ? 'WEBHOOK VERIFIED · 200 OK' : 'WEBHOOK -> SESSION'}
      </span>
    </div>
  );
}

function RlsMicroVisual({ active }: { active: boolean }) {
  const rows = ['users_01', 'billing_02', 'tokens_03'];

  return (
    <div className="flex h-full w-full flex-col justify-center gap-2 px-1">
      {rows.map((row, idx) => (
        <motion.div
          key={row}
          animate={{
            borderColor: active ? 'rgba(16, 185, 129, 0.28)' : 'rgba(239, 68, 68, 0.25)',
            backgroundColor: active ? 'rgba(16, 185, 129, 0.06)' : 'rgba(239, 68, 68, 0.05)',
          }}
          transition={{ duration: 0.25, delay: idx * 0.05 }}
          className="flex items-center justify-between rounded-[6px] border px-3 py-1.5 font-mono text-[10px]"
        >
          <span className="text-[#A1A1AA]">{row}</span>
          <span
            className={`inline-flex items-center gap-1 font-medium transition-colors duration-200 ${
              active ? 'text-[#34D399]' : 'text-[#F87171]'
            }`}
          >
            {active ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
            {active ? 'UID_ONLY' : 'PUBLIC'}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function ExposedKeysMicroVisual({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <motion.div
        animate={{
          borderColor: active ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)',
          backgroundColor: active ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.07)',
        }}
        transition={{ duration: 0.25 }}
        className="flex w-full items-center justify-between rounded-[6px] border px-3 py-2.5 font-mono text-[11px]"
      >
        <span className={active ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'}>
          {active ? '••••••••••••••' : 'sk-proj-94f8a...'}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.08em] ${
            active
              ? 'bg-[#10B981]/15 text-[#34D399]'
              : 'bg-[#EF4444]/15 text-[#F87171]'
          }`}
        >
          <Server className="h-2.5 w-2.5" />
          {active ? 'SERVER' : 'CLIENT'}
        </span>
      </motion.div>

      <div className="flex items-center gap-2 font-mono text-[10px] text-[#71717A]">
        <span
          className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`}
        />
        <span>{active ? 'process.env isolated' : 'leaked in dist/index.js'}</span>
      </div>
    </div>
  );
}

function RegressionsMicroVisual({ active }: { active: boolean }) {
  const jitterPath =
    'M 4 30 L 18 14 L 30 46 L 44 10 L 58 48 L 72 16 L 86 44 L 100 12 L 114 42 L 128 18 L 146 30';
  const stablePath =
    'M 4 30 L 42 30 L 54 30 L 66 24 L 76 34 L 86 30 L 146 30';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      <svg viewBox="0 0 150 56" className="h-14 w-full" fill="none">
        <motion.path
          d={active ? stablePath : jitterPath}
          stroke={active ? '#10B981' : '#EF4444'}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ d: active ? stablePath : jitterPath }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span
        className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
          active ? 'text-[#34D399]' : 'text-[#F87171]'
        }`}
      >
        {active ? 'STABLE · ZERO REGRESSION' : 'PROMPT-LOOP INSTABILITY'}
      </span>
    </div>
  );
}

function BentoCard({
  id,
  title,
  caption,
  active,
  pressed,
  onToggle,
  onHoverStart,
  onHoverEnd,
  enablePointerFx,
}: {
  id: DiagnosticVisualId;
  title: string;
  caption: string;
  active: boolean;
  pressed: boolean;
  onToggle: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  enablePointerFx: boolean;
}) {
  const cardX = useMotionValue(-300);
  const cardY = useMotionValue(-300);

  const idleSheenBg = useMotionTemplate`radial-gradient(260px circle at ${cardX}px ${cardY}px, rgba(248, 113, 113, 0.12), transparent 65%)`;
  const fixedSheenBg = useMotionTemplate`radial-gradient(260px circle at ${cardX}px ${cardY}px, rgba(16, 185, 129, 0.14), transparent 65%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enablePointerFx || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    cardX.set(event.clientX - rect.left);
    cardY.set(event.clientY - rect.top);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    onHoverStart();
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    onHoverEnd();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={pressed}
      data-card-id={id}
      data-active={active ? 'true' : 'false'}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className={`group relative flex h-full cursor-pointer select-none flex-col overflow-hidden rounded-[10px] border bg-[#0B0B0F]/70 p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 ${
        active
          ? 'border-[#10B981]/35'
          : 'border-white/[0.07] hover:border-white/[0.16]'
      }`}
    >
      {/* Dynamic 1px cursor-tracked sheen overlay (crimson idle -> emerald fixed on hover) */}
      {enablePointerFx && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ background: idleSheenBg }}
            className={`pointer-events-none absolute inset-0 rounded-[10px] transition-opacity duration-300 ${
              active ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <motion.div
            aria-hidden="true"
            style={{ background: fixedSheenBg }}
            className={`pointer-events-none absolute inset-0 rounded-[10px] transition-opacity duration-300 ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}

      {/* Visual Stage (65% of card) with faint 14px micro-dot matrix */}
      <div
        style={INNER_DOT_MATRIX_STYLE}
        className="relative z-10 flex h-[156px] w-full items-center justify-center rounded-[8px] border border-white/[0.05] bg-[#07070A]/80 p-3"
      >
        {id === 'pipeline' && <AgentPipelineMicroVisual active={active} />}
        {id === 'backend' && <FullStackBackendMicroVisual active={active} />}
        {id === 'billing' && <BillingAuthMicroVisual active={active} />}
        {id === 'rls' && <RlsMicroVisual active={active} />}
        {id === 'keys' && <ExposedKeysMicroVisual active={active} />}
        {id === 'regressions' && <RegressionsMicroVisual active={active} />}
      </div>

      {/* Ultra-Lean Copy */}
      <div className="relative z-10 mt-4">
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
          {title}
        </h3>
        <p className="mt-1 text-[13px] text-[#71717A]">{caption}</p>
      </div>
    </div>
  );
}

export function DiagnosticsBento() {
  const { diagnostics } = siteConfig;
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [activeCardId, setActiveCardId] = useState<DiagnosticVisualId | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<DiagnosticVisualId | null>(null);

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const spotlightOpacity = useMotionValue(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setFinePointer(mediaQuery.matches);
    syncPointer();
    mediaQuery.addEventListener('change', syncPointer);
    return () => mediaQuery.removeEventListener('change', syncPointer);
  }, []);

  const enablePointerFx = finePointer && !prefersReducedMotion;

  const gridRevealMask = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 80%)`;
  const ambientTorchBg = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.045), transparent 70%)`;

  const handleSectionPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!enablePointerFx || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  const handleSectionPointerLeave = () => {
    spotlightOpacity.set(0);
  };

  return (
    <section
      id={diagnostics.id}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative isolate scroll-mt-14 overflow-hidden"
    >
      {/* 1. Top Horizon Light Divider + Downward Radial Bloom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0">
        <div className="mx-auto h-px w-3/4 max-w-3xl bg-gradient-to-r from-transparent via-red-400/35 to-transparent" />
        <div className="mx-auto -mt-12 h-24 w-[520px] max-w-full bg-red-600/[0.08] blur-3xl" />
      </div>

      {/* 2. Layered Atmospheric Glow (Broken Crimson -> Hardened Emerald) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 24% 28%, rgba(185, 28, 28, 0.13), transparent 52%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 78%, rgba(16, 185, 129, 0.07), transparent 50%)',
          }}
        />
      </div>

      {/* 3. Vignetted Architectural Technical Grid + Cursor Light Reveal */}
      <div
        aria-hidden="true"
        style={BASE_GRID_STYLE}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {enablePointerFx && (
        <>
          {/* Layer A: Grid Reveal */}
          <motion.div
            aria-hidden="true"
            style={{
              ...REVEAL_GRID_BG,
              maskImage: gridRevealMask,
              WebkitMaskImage: gridRevealMask,
              opacity: spotlightOpacity,
            }}
            className="pointer-events-none absolute inset-0 -z-10"
          />

          {/* Layer B: Ambient Torch */}
          <motion.div
            aria-hidden="true"
            style={{
              background: ambientTorchBg,
              opacity: spotlightOpacity,
            }}
            className="pointer-events-none absolute inset-0 -z-10"
          />
        </>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              {diagnostics.eyebrow}
            </p>
            <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] sm:text-[34px]">
              {diagnostics.heading}
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#52525B]">
            {!finePointer ? (
              'Tap any module to inspect architecture'
            ) : (
              <>
                <span className="sm:hidden">Tap any module to inspect architecture</span>
                <span className="hidden sm:inline">Hover any module to inspect architecture</span>
              </>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {diagnostics.items.map((item) => {
            const isPressed = activeCardId === item.id;
            const isActive = isPressed || hoveredCardId === item.id;
            return (
              <BentoCard
                key={item.id}
                id={item.id}
                title={item.title}
                caption={item.caption}
                active={isActive}
                pressed={isPressed}
                onToggle={() =>
                  setActiveCardId((prev) => (prev === item.id ? null : item.id))
                }
                onHoverStart={() => setHoveredCardId(item.id)}
                onHoverEnd={() =>
                  setHoveredCardId((prev) => (prev === item.id ? null : prev))
                }
                enablePointerFx={enablePointerFx}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
