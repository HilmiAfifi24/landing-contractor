import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { Briefcase, Building2, Package, HardHat, Wallet, Users } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const items = [
  { icon: Briefcase, t: 'Sales', d: ['Prospek &', 'quotation'], chip: 'Quotation #124' },
  { icon: Building2, t: 'Project', d: ['SPK &', 'pelaksanaan'], chip: 'SPK-2024/08' },
  { icon: Package, t: 'Procurement', d: ['Material &', 'vendor'], chip: 'PO-0912 disetujui' },
  { icon: HardHat, t: 'Field Ops', d: ['Progress &', 'dokumentasi'], chip: 'Daily report' },
  { icon: Wallet, t: 'Finance', d: ['Billing &', 'collection'], chip: 'Invoice INV-208' },
  { icon: Users, t: 'HR & Payroll', d: ['Tim &', 'kinerja'], chip: 'Slip gaji Mei' },
];

export function Flow() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 85%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const [n, setN] = useState(reduce ? items.length : 0);

  useMotionValueEvent(fill, 'change', (v) => {
    if (reduce) return;
    const c = Math.min(items.length, Math.max(0, Math.floor(v * (items.length - 1) + 0.04) + 1));
    setN((p) => (p === c ? p : c));
  });

  return (
    <section className="fl" id="alur" ref={ref}>
      <div className="fl-bg" aria-hidden="true"><i /><i /></div>
      <div className="section-wrap">
        <motion.div className="fl-head" initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease }}>
          <div>
            <span className="eyebrow">03 — SATU DATA UNTUK SEMUA DIVISI</span>
            <h2>Satu alur.<br /><em>Tanpa putus.</em></h2>
          </div>
          <div className="fl-side">
            <p>Data tidak berhenti di satu divisi. Setiap proses menjadi fondasi untuk proses berikutnya.</p>
            <span className="fl-count"><i />{n}/{items.length} divisi terhubung</span>
          </div>
        </motion.div>

        <div className="fl-line">
          <div className="fl-track" aria-hidden="true">
            <motion.i className="fl-fill h" style={{ scaleX: reduce ? 1 : fill }} />
            <motion.i className="fl-fill v" style={{ scaleY: reduce ? 1 : fill }} />
            <span className="fl-packet" />
          </div>
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <div key={it.t} className={`fl-item ${i < n ? 'on' : ''} ${i === n - 1 ? 'cur' : ''}`}>
                <span className="fl-node"><Icon size={22} /></span>
                <span className="fl-num">0{i + 1}</span>
                <b>{it.t}</b>
                <span className="fl-d">{it.d[0]}<br />{it.d[1]}</span>
                <span className="fl-chip">{it.chip}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}