import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Bell, Gauge, FileDown } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const months = ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei'];
const revenue = [2.5, 3.0, 2.8, 3.3, 3.1, 3.7, 3.5, 4.0, 3.8, 4.2, 4.0, 4.9];
const cost = [1.7, 2.0, 1.9, 2.2, 2.1, 2.4, 2.3, 2.6, 2.5, 2.8, 2.6, 3.1];
const MAX = 5.2;
const periods = [3, 6, 12];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const fmt = (n) => n.toFixed(1).replace('.', ',');

function Num({ value, decimals = 1, prefix = '', suffix = '' }) {
  const [v, setV] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const c = animate(from.current, value, { duration: 0.8, ease: 'easeOut', onUpdate: (x) => { from.current = x; setV(x); } });
    return () => c.stop();
  }, [value]);
  return <>{prefix}{v.toFixed(decimals).replace('.', ',')}{suffix}</>;
}

const perks = [
  [Bell, 'Peringatan otomatis saat biaya melewati batas anggaran'],
  [Gauge, 'KPI proyek real-time tanpa rekap manual'],
  [FileDown, 'Laporan siap kirim ke direksi dalam satu klik'],
];

export function Dashboard() {
  const reduce = useReducedMotion();
  const [p, setP] = useState(12);
  const [hover, setHover] = useState(null);

  const start = 12 - p;
  const rev = revenue.slice(start);
  const cst = cost.slice(start);
  const mon = months.slice(start);
  const totalRev = sum(rev);
  const totalCost = sum(cst);
  const margin = ((totalRev - totalCost) / totalRev) * 100;
  const prevRev = p < 12 ? sum(revenue.slice(start - p, start)) : null;
  const growth = prevRev ? ((totalRev / prevRev) - 1) * 100 : 12.8;

  return (
    <section className="db section-wrap">
      <motion.div className="db-copy" initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease }}>
        <span className="eyebrow orange-text">04 — DASHBOARD MANAJEMEN</span>
        <h2>Lihat kondisi bisnis<br /><em>tanpa menunggu rekap.</em></h2>
        <p>Dari satu dashboard, manajemen dapat melihat area yang membutuhkan perhatian dan menentukan tindakan berikutnya dengan lebih cepat.</p>
        <ul className="db-perks">
          {perks.map(([Icon, t]) => <li key={t}><span><Icon size={16} /></span>{t}</li>)}
        </ul>
        <a href="#demo" className="button button-primary">Lihat cara kerjanya <ArrowUpRight size={17} /></a>
      </motion.div>

      <motion.div className="db-wrap" initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay: 0.1, ease }}>
        <div className="db-card">
          <div className="db-top">
            <span className="db-label">PORTFOLIO INSIGHT</span>
            <div className="db-seg" role="tablist">
              {periods.map((x) => (
                <button key={x} role="tab" aria-selected={p === x} className={p === x ? 'on' : ''} onClick={() => setP(x)}>
                  {p === x && <motion.span layoutId="db-seg" className="db-segpill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span>{x} bln</span>
                </button>
              ))}
            </div>
          </div>

          <h3>Performa portofolio</h3>
          <div className="db-big">
            <Num value={totalRev} prefix="Rp " suffix="M" />
            <small className={growth >= 0 ? 'up' : 'down'}>{growth >= 0 ? '+' : ''}<Num value={growth} />% ↗</small>
          </div>

          <div className="db-bars">
            {rev.map((r, i) => (
              <div key={mon[i]} className={`db-col ${i === rev.length - 1 ? 'cur' : ''}`} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                {hover === i && <div className="db-tip"><b>{mon[i]}</b><span><i className="b" />Rev Rp {fmt(r)}M</span><span><i className="y" />Cost Rp {fmt(cst[i])}M</span></div>}
                <motion.i className="rv" initial={{ height: 0 }} animate={{ height: `${(r / MAX) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20, delay: reduce ? 0 : i * 0.03 }} />
                <motion.i className="cs" initial={{ height: 0 }} animate={{ height: `${(cst[i] / MAX) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20, delay: reduce ? 0 : i * 0.03 + 0.05 }} />
              </div>
            ))}
          </div>
          <div className="db-months">{mon.map((m, i) => <span key={m} className={rev.length > 6 && i % 2 ? 'hide' : ''}>{m}</span>)}</div>

          <div className="db-stats">
            <div><small><i className="b" />Revenue</small><b><Num value={totalRev} prefix="Rp " suffix="M" /></b></div>
            <div><small><i className="y" />Cost</small><b><Num value={totalCost} prefix="Rp " suffix="M" /></b></div>
            <div><small><i className="g" />Margin</small><b><Num value={margin} suffix="%" /></b></div>
          </div>
        </div>

        <motion.div className="db-float" animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <span><Bell size={16} /></span>
          <div><small>Perlu perhatian</small><strong>2 proyek mendekati batas budget</strong></div>
        </motion.div>
      </motion.div>
    </section>
  );
}