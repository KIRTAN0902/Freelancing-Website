import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config';
import { RescueSimulator } from './RescueSimulator';

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden">
      {/* Multi-layered Obsidian-Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute -inset-x-24 -top-28 -bottom-24 z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 pt-28 pb-16 sm:px-8 md:pt-32 sm:pb-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[48fr_52fr] lg:gap-12">
          {/* Left Column (48%) */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
            >
              {hero.eyebrow}
            </motion.p>

            <h1 className="mt-4 max-w-[540px] text-balance text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#FAFAFA]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  {hero.lineOne}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  {hero.lineTwoPrefix}
                  <span className="text-ember-gradient">{hero.lineTwoHighlight}</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-[490px] text-[16px] leading-[1.55] text-[#A1A1AA]"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#FAFAFA] px-5 text-[14px] font-medium text-[#09090B] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E4E4E7]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Hairline Divider + 4-Stat Typographic Anchor Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-10 border-t border-[#1F1F24] pt-7"
            >
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#FAFAFA] tabular-nums sm:text-[30px]">
                      {stat.value}
                    </dt>
                    <dd className="mt-2 text-[12px] leading-[1.35] text-[#71717A]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Right Column (52%) — Live Interactive System Rescue Simulator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <RescueSimulator />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
