import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config';

export function ShippedSystems() {
  const { shippedSystems } = siteConfig;

  return (
    <section
      id={shippedSystems.id}
      className="relative isolate scroll-mt-14 overflow-hidden border-t border-[#1A1A20]"
    >
      {/* Restrained monochrome + emerald ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.06), transparent 55%)',
        }}
      />

      <div className="mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            {shippedSystems.eyebrow}
          </p>
          <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] sm:text-[34px]">
            {shippedSystems.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {shippedSystems.items.map((system, index) => {
            const walkthroughHref = system.walkthroughUrl?.trim();
            return (
              <motion.article
                key={system.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-white/[0.07] bg-[#0B0B0F]/75 p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 hover:border-emerald-500/30"
              >
                {/* Top specular emerald rim on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                      />
                      <h3 className="font-mono text-[13px] font-semibold tracking-[0.08em] text-[#FAFAFA]">
                        {system.codename}
                      </h3>
                    </div>

                    {walkthroughHref && (
                      <a
                        href={walkthroughHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-[4px] border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#34D399] transition-colors hover:border-[#10B981]/50 hover:bg-[#10B981]/15"
                      >
                        <span>Walkthrough</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-1.5 text-[14.5px] font-medium tracking-[-0.01em] text-[#E4E4E7]">
                    {system.subtitle}
                  </p>

                  <div className="my-4 h-px bg-white/[0.06]" />

                  <div className="space-y-3.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
                        Problem
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#A1A1AA]">
                        {system.problem}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#34D399]/85">
                        Architecture
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#D4D4D8]">
                        {system.architecture}
                      </p>
                    </div>
                  </div>
                </div>

                <ul
                  aria-label={`${system.codename} technology stack`}
                  className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4"
                >
                  {system.stack.map((pill) => (
                    <li
                      key={pill}
                      className="rounded-[5px] border border-white/[0.08] bg-[#111116] px-2 py-0.5 font-mono text-[10.5px] text-[#A1A1AA] transition-colors duration-200 group-hover:border-white/[0.12] group-hover:text-[#D4D4D8]"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
