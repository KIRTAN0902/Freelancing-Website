import { motion } from 'framer-motion';
import { siteConfig } from '../config';

export function SafeAccessPipeline() {
  const { workflow } = siteConfig;

  return (
    <section
      id={workflow.id}
      className="scroll-mt-14 border-t border-[#1A1A20]"
    >
      <div className="mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            {workflow.eyebrow}
          </p>
          <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] sm:text-[34px]">
            {workflow.heading}
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Horizontal Line + Scroll-Triggered Light Beam (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-[22px] hidden h-px overflow-hidden bg-[#1F1F26] lg:block"
          >
            <motion.div
              initial={{ x: '-35%', opacity: 0 }}
              whileInView={{ x: '115%', opacity: [0, 1, 1, 0] }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#FCA5A5] to-transparent"
            />
          </div>

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.nodes.map((node, index) => (
              <motion.li
                key={node.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative flex flex-col"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#26262E] bg-[#0D0D10] font-mono text-[12px] font-medium text-[#FAFAFA] tabular-nums">
                    {node.index}
                  </span>
                </div>

                <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
                  {node.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#71717A]">{node.caption}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
