import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  CreditCard,
  Database,
  FileWarning,
  Globe,
  KeyRound,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Webhook,
  Wrench,
} from 'lucide-react';
import { siteConfig, type SimulatorScenarioId } from '../config';

interface SimulationProps {
  production: boolean;
  onToggle: () => void;
}

function AgentPipelineSimulation({ production }: SimulationProps) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-[#71717A]">agents/orchestrator.py</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 uppercase tracking-[0.06em] transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399]'
              : 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              production ? 'bg-[#10B981]' : 'bg-[#EF4444]'
            }`}
          />
          {production ? '200 OK · TYPED WRITE' : 'NO RETRIES · RAW TEXT'}
        </span>
      </div>

      {!production ? (
        <div className="relative my-6 flex items-center justify-between gap-2 px-1 sm:px-3">
          <div className="pointer-events-none absolute left-[72px] right-[72px] top-1/2 -translate-y-1/2">
            <div className="h-px w-full border-t border-dashed border-[#EF4444]/40" />
            <motion.span
              key="raw-prompt-pulse"
              className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]"
              initial={{ left: '0%', opacity: 0 }}
              animate={{ left: ['0%', '62%', '62%'], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            />
          </div>

          <div className="relative z-10 flex w-[112px] flex-col items-center rounded-[8px] border border-[#24242B] bg-[#111115] px-2.5 py-3 text-center">
            <Terminal className="h-4 w-4 text-[#A1A1AA]" />
            <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">PROMPT</span>
            <span className="mt-0.5 font-mono text-[10px] text-[#71717A]">single call</span>
          </div>

          <div className="relative z-10 flex w-[138px] flex-col items-center rounded-[8px] border border-[#EF4444]/45 bg-[#1B0E10] px-2.5 py-3 text-center">
            <FileWarning className="h-4 w-4 text-[#F87171]" />
            <span className="mt-2 font-mono text-[11px] font-medium text-[#FCA5A5]">
              UNVALIDATED
            </span>
            <span className="mt-0.5 font-mono text-[10px] text-[#F87171]">no retries</span>
          </div>
        </div>
      ) : (
        <div className="relative my-6 flex items-center justify-between gap-2 px-1 sm:px-2">
          <div className="pointer-events-none absolute left-[52px] right-[52px] top-1/2 -translate-y-1/2">
            <div className="h-px w-full bg-[#222229]" />
            <motion.span
              key="prod-agent-1"
              className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]"
              initial={{ left: '0%', opacity: 0 }}
              animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.span
              key="prod-agent-2"
              className="absolute -top-[3px] h-[6px] w-[6px] rounded-full bg-[#34D399]"
              initial={{ left: '0%', opacity: 0 }}
              animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="relative z-10 flex w-[92px] flex-col items-center rounded-[8px] border border-[#10B981]/35 bg-[#0A1914] px-2 py-3 text-center">
            <Bot className="h-4 w-4 text-[#34D399]" />
            <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">ROUTER</span>
            <span className="mt-0.5 font-mono text-[10px] text-[#34D399]">classified</span>
          </div>

          <div className="relative z-10 flex w-[96px] flex-col items-center rounded-[8px] border border-[#10B981]/45 bg-[#0A1914] px-2 py-3 text-center">
            <Wrench className="h-4 w-4 text-[#34D399]" />
            <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">
              TOOL CALLS
            </span>
            <span className="mt-0.5 font-mono text-[10px] text-[#34D399]">retried</span>
          </div>

          <div className="relative z-10 flex w-[96px] flex-col items-center rounded-[8px] border border-[#10B981]/45 bg-[#0A1914] px-2 py-3 text-center">
            <Database className="h-4 w-4 text-[#34D399]" />
            <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">DB WRITE</span>
            <span className="mt-0.5 font-mono text-[10px] text-[#34D399]">200 OK</span>
          </div>
        </div>
      )}

      <div className="rounded-[6px] border border-[#1E1E24] bg-[#09090B] px-3 py-2 font-mono text-[11px]">
        {production ? (
          <span className="text-[#34D399]">
            + ROUTER -&gt; TOOL CALLS -&gt; TYPED DB WRITE <span className="text-[#71717A]">// 200 OK</span>
          </span>
        ) : (
          <span className="text-[#F87171]">
            - PROMPT -&gt; UNVALIDATED TEXT <span className="text-[#71717A]">// no schema or retries</span>
          </span>
        )}
      </div>
    </div>
  );
}

function RlsSimulation({ production, onToggle }: SimulationProps) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-[#71717A]">public.users · RLS policy</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 uppercase tracking-[0.06em] transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399]'
              : 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              production ? 'bg-[#10B981]' : 'bg-[#EF4444]'
            }`}
          />
          {production ? 'RLS ENFORCED' : '403 / PUBLIC LEAK'}
        </span>
      </div>

      <div className="relative my-6 flex items-center justify-between gap-2 px-1 sm:px-3">
        <div className="pointer-events-none absolute left-[64px] right-[64px] top-1/2 -translate-y-1/2">
          <div className="h-px w-full bg-[#222229]" />
          {!production ? (
            <>
              <motion.span
                key="leak-1"
                className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]"
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
              />
              <motion.span
                key="leak-2"
                className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]"
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
                transition={{ duration: 1.9, delay: 0.95, repeat: Infinity, ease: 'linear' }}
              />
            </>
          ) : (
            <>
              <motion.span
                key="safe-1"
                className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]"
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: ['0%', '50%', '96%'], opacity: [0, 1, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.span
                key="blocked-1"
                className="absolute -top-[3px] h-[6px] w-[6px] rounded-full bg-[#EF4444]/80"
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: ['0%', '43%', '35%'], opacity: [0, 1, 0] }}
                transition={{ duration: 2.1, delay: 1.05, repeat: Infinity, ease: 'easeOut' }}
              />
            </>
          )}
        </div>

        <div className="relative z-10 flex w-[92px] flex-col items-center rounded-[8px] border border-[#24242B] bg-[#111115] px-2.5 py-3 text-center">
          <Globe className="h-4 w-4 text-[#A1A1AA]" />
          <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">Client</span>
          <span className="mt-0.5 font-mono text-[10px] text-[#71717A]">
            {production ? 'jwt_uid' : 'anon_key'}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={onToggle}
          whileTap={{ scale: 0.94 }}
          animate={{ scale: production ? [0.92, 1.06, 1] : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          aria-label="Toggle Auth and RLS state"
          className={`relative z-10 flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/60 bg-[#0B1C16] text-[#34D399]'
              : 'border-dashed border-[#EF4444]/60 bg-[#1B0E10] text-[#F87171]'
          }`}
        >
          {production ? <ShieldCheck className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em]">
            {production ? 'LOCKED' : 'OPEN'}
          </span>
        </motion.button>

        <div className="relative z-10 flex w-[98px] flex-col items-center rounded-[8px] border border-[#24242B] bg-[#111115] px-2.5 py-3 text-center">
          <Database className="h-4 w-4 text-[#A1A1AA]" />
          <span className="mt-2 font-mono text-[11px] font-medium text-[#F4F4F5]">Supabase</span>
          <span className="mt-0.5 font-mono text-[10px] text-[#71717A]">
            {production ? 'row scoped' : 'all rows'}
          </span>
        </div>
      </div>

      <div className="rounded-[6px] border border-[#1E1E24] bg-[#09090B] px-3 py-2 font-mono text-[11px]">
        {production ? (
          <span className="text-[#34D399]">
            + USING (auth.uid() = user_id) <span className="text-[#71717A]">// locked shield</span>
          </span>
        ) : (
          <span className="text-[#F87171]">
            - USING (true) <span className="text-[#71717A]">// open table policy</span>
          </span>
        )}
      </div>
    </div>
  );
}

function InfraSimulation({ production }: SimulationProps) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-[#71717A]">edge secrets + stripe webhook</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 uppercase tracking-[0.06em] transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#34D399]'
              : 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              production ? 'bg-[#10B981]' : 'bg-[#EF4444]'
            }`}
          />
          {production ? 'VAULTED / SYNCED' : 'EXPOSED KEY / 400 SIG_ERR'}
        </span>
      </div>

      <div className="my-5 grid grid-cols-2 gap-3">
        {/* Secrets Panel */}
        <div
          className={`flex min-h-[124px] flex-col justify-between rounded-[8px] border p-3 transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/35 bg-[#091511]'
              : 'border-[#EF4444]/35 bg-[#160B0D]'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-[#D4D4D8]">
              {production ? (
                <Server className="h-3.5 w-3.5 text-[#34D399]" />
              ) : (
                <Globe className="h-3.5 w-3.5 text-[#F87171]" />
              )}
              {production ? 'Server Edge' : 'Client Bundle'}
            </span>
            <span className={production ? 'text-[#34D399]' : 'text-[#F87171]'}>
              {production ? 'VAULT' : 'LEAK'}
            </span>
          </div>

          <div className="space-y-1.5 font-mono text-[10px]">
            <div
              className={`flex items-center justify-between rounded-[5px] border px-2 py-1.5 ${
                production
                  ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]'
                  : 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#FCA5A5]'
              }`}
            >
              <span className="flex items-center gap-1">
                {production ? <Lock className="h-3 w-3" /> : <KeyRound className="h-3 w-3" />}
                OPENAI_KEY
              </span>
              <span>{production ? 'ENV' : 'PUBLIC'}</span>
            </div>
            <div
              className={`flex items-center justify-between rounded-[5px] border px-2 py-1.5 ${
                production
                  ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]'
                  : 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#FCA5A5]'
              }`}
            >
              <span className="flex items-center gap-1">
                {production ? <Lock className="h-3 w-3" /> : <KeyRound className="h-3 w-3" />}
                STRIPE_SEC
              </span>
              <span>{production ? 'ENV' : 'EXPOSED'}</span>
            </div>
          </div>
        </div>

        {/* Stripe Webhook Panel */}
        <div
          className={`flex min-h-[124px] flex-col justify-between rounded-[8px] border p-3 transition-colors duration-200 ${
            production
              ? 'border-[#10B981]/35 bg-[#091511]'
              : 'border-[#EF4444]/35 bg-[#160B0D]'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-[#D4D4D8]">
              <CreditCard className="h-3.5 w-3.5 text-[#A1A1AA]" />
              Stripe Sync
            </span>
            <span className={production ? 'text-[#34D399]' : 'text-[#F87171]'}>
              {production ? '200 OK' : '400 ERR'}
            </span>
          </div>

          <div className="relative my-2 flex items-center justify-between px-1">
            <div className="pointer-events-none absolute left-7 right-7 top-1/2 h-px -translate-y-1/2 bg-[#24242B]">
              <motion.span
                className={`absolute -top-[3px] h-[6px] w-[6px] rounded-full ${
                  production ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                }`}
                animate={
                  production
                    ? { left: ['0%', '92%'], opacity: [0, 1, 0] }
                    : { left: ['0%', '48%', '48%'], opacity: [0, 1, 0] }
                }
                transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#26262E] bg-[#111115]">
              <Webhook
                className={`h-3.5 w-3.5 ${production ? 'text-[#34D399]' : 'text-[#F87171]'}`}
              />
            </div>

            <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#26262E] bg-[#111115]">
              {production ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
              ) : (
                <Database className="h-3.5 w-3.5 text-[#71717A]" />
              )}
            </div>
          </div>

          <p
            className={`font-mono text-[10px] ${
              production ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'
            }`}
          >
            {production ? 'Idempotent DB upsert' : 'Dropped webhook event'}
          </p>
        </div>
      </div>

      <div className="rounded-[6px] border border-[#1E1E24] bg-[#09090B] px-3 py-2 font-mono text-[11px]">
        {production ? (
          <span className="text-[#34D399]">
            + Edge vault + verified Stripe sig <span className="text-[#71717A]">// synced</span>
          </span>
        ) : (
          <span className="text-[#F87171]">
            - Client key leak + 400 sig mismatch <span className="text-[#71717A]">// broken</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function RescueSimulator() {
  const [scenario, setScenario] = useState<SimulatorScenarioId>('agent');
  const [production, setProduction] = useState(false);

  return (
    <div className="w-full overflow-hidden rounded-[12px] border border-[#26262C] bg-[#0D0D10]">
      {/* Browser Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E1E24] bg-[#101014] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272E]" />
        </div>

        {/* RAW / PRODUCTION Interactive Pill Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={production}
          onClick={() => setProduction((prev) => !prev)}
          className="relative inline-flex cursor-pointer items-center rounded-full border border-[#27272E] bg-[#09090B] p-0.5 font-mono text-[10px] uppercase tracking-[0.08em]"
        >
          <span
            className={`relative z-10 px-2.5 py-1 transition-colors duration-200 ${
              !production ? 'text-[#FCA5A5]' : 'text-[#71717A]'
            }`}
          >
            {!production && (
              <motion.span
                layoutId="sim-mode-pill"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/15"
              />
            )}
            RAW
          </span>
          <span
            className={`relative z-10 px-2.5 py-1 transition-colors duration-200 ${
              production ? 'text-[#6EE7B7]' : 'text-[#71717A]'
            }`}
          >
            {production && (
              <motion.span
                layoutId="sim-mode-pill"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full border border-[#10B981]/40 bg-[#10B981]/15"
              />
            )}
            PRODUCTION
          </span>
        </button>
      </div>

      {/* Scenario Tabs with Framer Motion layoutId */}
      <div
        role="tablist"
        aria-label="System architecture scenarios"
        className="grid grid-cols-3 border-b border-[#1E1E24] bg-[#0A0A0D] p-1.5"
      >
        {siteConfig.hero.simulatorScenarios.map((tab) => {
          const active = scenario === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setScenario(tab.id)}
              className={`relative cursor-pointer rounded-[6px] px-2 py-1.5 font-mono text-[11px] transition-colors duration-150 ${
                active ? 'text-[#FAFAFA]' : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="simulator-active-tab"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-[6px] border border-[#2E2E36] bg-[#16161B]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Simulation Stage */}
      <div className="min-h-[240px] p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="h-full"
          >
            {scenario === 'agent' && (
              <AgentPipelineSimulation
                production={production}
                onToggle={() => setProduction((prev) => !prev)}
              />
            )}
            {scenario === 'rls' && (
              <RlsSimulation
                production={production}
                onToggle={() => setProduction((prev) => !prev)}
              />
            )}
            {scenario === 'infra' && (
              <InfraSimulation
                production={production}
                onToggle={() => setProduction((prev) => !prev)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Hint Pill */}
      <div className="flex items-center justify-center border-t border-[#1A1A20] bg-[#0A0A0D] px-4 py-2.5">
        <button
          type="button"
          onClick={() => setProduction((prev) => !prev)}
          className="cursor-pointer rounded-full border border-[#222229] bg-[#111115] px-3 py-1 font-mono text-[10px] tracking-[0.04em] text-[#A1A1AA] transition-colors duration-150 hover:border-[#383842] hover:text-[#F4F4F5]"
        >
          {siteConfig.hero.simulatorHint}
        </button>
      </div>
    </div>
  );
}
