import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle, Mail, FileText, FileSpreadsheet, X } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

function Card({ cls, i, num, title, text, children }) {
  const reduce = useReducedMotion();
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.div className={cls} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: i * 0.1, ease }}>
      <article className="pb-card" onMouseMove={move}>
        <div className="pb-vis">{children}</div>
        <span className="pb-num">{num}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </article>
    </motion.div>
  );
}

const chips = [
  { icon: <FileSpreadsheet size={14} />, label: 'laporan_FINAL_v3.xlsx', left: '6%', top: '14%', r: '-4deg', d: '0s', tone: 'green' },
  { icon: <MessageCircle size={14} />, label: 'Grup WhatsApp proyek', left: '52%', top: '10%', r: '3deg', d: '-1.2s', tone: 'green' },
  { icon: <Mail size={14} />, label: 'Email vendor', left: '14%', top: '64%', r: '3deg', d: '-2.4s', tone: 'blue' },
  { icon: <FileText size={14} />, label: 'revisi_(2).pdf', left: '60%', top: '62%', r: '-3deg', d: '-3.4s', tone: 'red' },
];

function Scattered() {
  return (
    <>
      {chips.map((c) => (
        <span key={c.label} className={`pb-chip ${c.tone}`} style={{ left: c.left, top: c.top, '--r': c.r, animationDelay: c.d }}>
          {c.icon}{c.label}
        </span>
      ))}
      <span className="pb-pill danger pb-center"><i />Data tidak sinkron</span>
    </>
  );
}

const bars = [[40, 36], [52, 50], [60, 64], [66, 82], [72, 100]];

function Bars({ reduce }) {
  return (
    <>
      <span className="pb-pill danger pb-tag"><i />+28% over budget</span>
      <div className="pb-bars">
        {bars.map(([b, r], i) => (
          <div className="pb-bp" key={i}>
            <i className="b" style={{ height: `${b}%` }} />
            <motion.i className={r > b ? 'r over' : 'r'} style={{ height: `${r}%`, originY: 1 }} initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease }} />
          </div>
        ))}
      </div>
      <div className="pb-legend"><span><i className="b" />Budget</span><span><i className="r" />Realisasi</span></div>
    </>
  );
}

function Late() {
  return (
    <div className="pb-late">
      <div className="pb-lrow">
        <svg viewBox="0 0 48 48" className="pb-clock" aria-hidden="true">
          <circle cx="24" cy="24" r="20" />
          <line className="hh" x1="24" y1="24" x2="24" y2="13" />
          <line className="mh" x1="24" y1="24" x2="24" y2="8" />
        </svg>
        <div><small>Laporan lapangan</small><strong>Update terakhir 7 hari lalu</strong></div>
        <span className="pb-pill danger"><i />Terlambat</span>
      </div>
      <div className="pb-skel"><i /><i /><i /></div>
    </div>
  );
}

function Chain() {
  return (
    <div className="pb-chain">
      <span className="pb-node"><MessageCircle size={14} />Chat</span><i className="pb-link" />
      <span className="pb-node"><Mail size={14} />Email</span><i className="pb-link" />
      <span className="pb-node"><FileText size={14} />Kertas</span><i className="pb-link" />
      <span className="pb-node stuck"><X size={14} />Tersangkut</span>
    </div>
  );
}

export function Problems() {
  const reduce = useReducedMotion();
  return (
    <section className="pb section-wrap">
      <motion.div className="pb-head" initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease }}>
        <div>
          <span className="eyebrow orange-text">01 — MASALAH YANG KAMI SELESAIKAN</span>
          <h2>Satu proyek, banyak risiko <em>yang harus dikendalikan.</em></h2>
        </div>
        <p>Ketika data tersebar, keputusan menjadi lambat. NusaBuild menyatukan seluruh operasional agar Anda dapat fokus membangun.</p>
      </motion.div>

      <div className="pb-grid">
        <Card cls="pb-c1" i={0} num="01" title="Data terpecah" text="Spreadsheet, chat, dan dokumen berbeda membuat informasi sulit dipercaya."><Scattered /></Card>
        <Card cls="pb-c2" i={1} num="02" title="Biaya tak terukur" text="Budget dan realisasi sulit dibandingkan sebelum masalah membesar."><Bars reduce={reduce} /></Card>
        <Card cls="pb-c3" i={2} num="03" title="Laporan terlambat" text="Manajemen baru tahu kondisi lapangan setelah semuanya terlambat."><Late /></Card>
        <Card cls="pb-c4" i={3} num="04" title="Approval manual" text="Pengajuan terselip di komunikasi dan tidak memiliki jejak yang jelas."><Chain /></Card>
      </div>
    </section>
  );
}