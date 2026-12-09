import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Building2, Home, Wrench, Zap, Check } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const items = [
  { icon: Building2, t: 'Kontraktor umum', d: 'Kelola banyak proyek dan tim dalam satu pandangan menyeluruh.', pts: ['Multi-proyek dalam satu dashboard', 'Konsolidasi biaya antar proyek', 'Kontrol subkontraktor & vendor'], mods: ['Project', 'Finance', 'Procurement'] },
  { icon: Home, t: 'Developer properti', d: 'Hubungkan proyek, biaya, vendor, dan progres pembangunan.', pts: ['Progres per unit atau cluster', 'Biaya dan vendor terhubung', 'Laporan siap untuk investor'], mods: ['Project', 'Cost Control', 'Dashboard'] },
  { icon: Wrench, t: 'Kontraktor spesialis', d: 'Fokus pada pekerjaan berkualitas dengan operasional yang rapi.', pts: ['Fokus pada lingkup pekerjaan', 'Opname dan progres terukur', 'Penagihan bertahap lebih rapi'], mods: ['Field Ops', 'Billing'] },
  { icon: Zap, t: 'Perusahaan MEP & fit-out', d: 'Pastikan setiap detail pekerjaan dan material terkendali.', pts: ['Kontrol material dan stok', 'Variation order tercatat jelas', 'Koordinasi lintas trade'], mods: ['Procurement', 'Field Ops', 'Project'] },
];

export function Audience() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(0);

  return (
    <section className="au" id="untuk-siapa">
      <div className="section-wrap">
        <motion.div className="au-head" initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease }}>
          <span className="eyebrow orange-text">05 — DIBUAT UNTUK ANDA</span>
          <h2>Dibangun untuk bisnis<br /><em>yang terus bertumbuh.</em></h2>
          <p>Apapun skala dan spesialisasi Anda, NusaBuild mengikuti cara kerja bisnis konstruksi Anda.</p>
        </motion.div>

        <motion.div className="au-row" initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.1, ease }}>
          {items.map((it, i) => {
            const Icon = it.icon;
            const active = on === i;
            return (
              <div key={it.t} role="button" tabIndex={0} aria-expanded={active} className={`au-p ${active ? 'on' : ''}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOn(i)}>
                <Icon className="au-bg" size={150} strokeWidth={1} aria-hidden="true" />
                <div className="au-top">
                  <span className="au-ico"><Icon size={22} /></span>
                  <span className="au-n">0{i + 1}</span>
                </div>
                <div className="au-body">
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                  <div className="au-more">
                    <ul>{it.pts.map((x) => <li key={x}><Check size={12} />{x}</li>)}</ul>
                    <div className="au-chips">{it.mods.map((m) => <span key={m}>{m}</span>)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}