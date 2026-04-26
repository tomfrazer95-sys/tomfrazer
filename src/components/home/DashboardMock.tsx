"use client";

import { motion } from "framer-motion";

export function DashboardMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 0.03, 0.26, 1] }}
      className="w-full overflow-hidden rounded-2xl border border-gray-100/80 bg-surface p-1 shadow-sm"
    >
      <div className="rounded-xl bg-ink-50/80 p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-gray-100/90 pb-3">
          <p className="text-xs font-semibold text-fg/90">Global cash (USD)</p>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700">
            +4.2%
          </span>
        </div>
        <div className="mt-4 flex h-32 items-end gap-1.5 sm:h-40">
          {[40, 55, 35, 70, 50, 85, 65, 90, 75, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-brand-600/10 to-brand-600/30"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-gray-100/80 bg-surface py-2.5">
            <p className="text-[10px] text-fg-subtle">In transit</p>
            <p className="text-sm font-semibold text-fg/90">$2.1M</p>
          </div>
          <div className="rounded-xl border border-gray-100/80 bg-surface py-2.5">
            <p className="text-[10px] text-fg-subtle">Forecast</p>
            <p className="text-sm font-semibold text-fg/90">98.1%</p>
          </div>
          <div className="rounded-xl border border-gray-100/80 bg-surface py-2.5">
            <p className="text-[10px] text-fg-subtle">Entities</p>
            <p className="text-sm font-semibold text-fg/90">34</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
