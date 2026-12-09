import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Building2, HardHat, Wallet, Users, Camera } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];
const anim = (delay = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.5, ease } });

/* ---------- Visual per tab ---------- */
function Head({ title, live }) {
  return <div className="fx-vhead"><span>{title}</span>{live && <b className="live"><i />LIVE</b>}</div>;
}

function VProject() {
  const steps = [['Quotation disetujui', 'Sales · 02 Mei 2024', 'done'], ['SPK & kontrak dibuat', 'Legal · 05 Mei 2024', 'done'], ['Pelaksanaan proyek', 'Project team · berjalan', 'now'], ['Serah terima & BAST', 'Menunggu penyelesaian', 'todo']];
  return (
    <div className="fx-v">
      <Head title="PROJECT TIMELINE" live />
      <div className="fx-steps">
        {steps.map(([t, s, k], i) => (
          <motion.div key={t} className={`fx-step ${k}`} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease }}>
            <i>{k === 'done' ? <Check size={12} /> : k === 'now' ? <span className="dotp" /> : null}</i>
            <div><strong>{t}</strong><small>{s}</small></div>
            {k === 'now' && <b>68%</b>}
          </motion.div>
        ))}
      </div>
      <div className="fx-prog">
        <div><span>Overall progress</span><strong>68%</strong></div>
        <div className="bar"><motion.i initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ delay: 0.6, duration: 1.2, ease }} /></div>
      </div>
    </div>
  );
}

function VField() {
  return (
    <div className="fx-v">
      <Head title="S-CURVE · PROGRESS LAPANGAN" live />
      <svg viewBox="0 0 300 120" className="fx-scurve">
        <path className="plan" d="M0 110 C60 108 90 90 130 62 S220 14 300 10" />
        <motion.path className="act" d="M0 110 C60 109 90 94 130 70 S200 36 235 30" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 1.6, ease: 'easeInOut' }} />
        <motion.circle className="dot" cx="235" cy="30" r="5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.8, type: 'spring' }} />
      </svg>
      <div className="fx-photos">
        {[0, 1, 2].map((i) => <motion.div key={i} className={`fx-ph p${i}`} initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.5 + i * 0.12 }}><Camera size={16} /></motion.div>)}
        <span>+9 foto</span>
      </div>
      <motion.div className="fx-note" {...anim(1)}><Check size={14} /> Daily report terkirim · 16.42</motion.div>
    </div>
  );
}

function VFinance() {
  const rows = [['Material', 78, ''], ['Tenaga kerja', 64, ''], ['Alat berat', 96, 'warn']];
  return (
    <div className="fx-v">
      <Head title="BUDGET VS REALISASI" />
      <div className="fx-fin">
        <svg viewBox="0 0 90 90" className="fx-donut">
          <circle cx="45" cy="45" r="36" className="trk" />
          <motion.circle cx="45" cy="45" r="36" className="val" strokeDasharray="226.2" initial={{ strokeDashoffset: 226.2 }} animate={{ strokeDashoffset: 226.2 * 0.28 }} transition={{ delay: 0.3, duration: 1.4, ease }} />
        </svg>
        <div className="fx-donut-t"><strong>72%</strong><small>terealisasi</small></div>
      </div>
      <div className="fx-rows">
        {rows.map(([n, v, w], i) => (
          <div key={n}><span>{n}<b>{v}%</b></span><div className="bar"><motion.i className={w} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ delay: 0.5 + i * 0.15, duration: 1, ease }} /></div></div>
        ))}
      </div>
    </div>
  );
}

const crew = ['A', 'R', 'D', 'S', 'M', 'N', 'F', 'I', 'B', 'T', 'L', 'K'];
function VPeople() {
  return (
    <div className="fx-v">
      <Head title="ABSENSI HARI INI" live />
      <div className="fx-crew">
        {crew.map((c, i) => <motion.span key={c} className={`fx-av ${i === 4 || i === 9 ? 'izin' : ''}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}>{c}</motion.span>)}
      </div>
      <motion.div className="fx-stat" {...anim(0.7)}><div><small>Kehadiran</small><strong>92%</strong></div><div><small>Lembur</small><strong>14 jam</strong></div><div><small>Izin</small><strong>2</strong></div></motion.div>
      <motion.div className="fx-note" {...anim(0.9)}><Check size={14} /> Slip gaji Mei terkirim ke 48 karyawan</motion.div>
    </div>
  );
}

const tabs = [
  { id: 'project', icon: Building2, title: 'Project Management', sub: 'Dari kontrak hingga serah terima', num: '01 / 04', head: <>Kelola siklus proyek<br />dengan percaya diri.</>, desc: 'Semua tahapan proyek terdokumentasi dalam satu alur, sehingga tidak ada informasi penting yang hilang saat proyek berpindah dari sales ke operasional.', points: ['Quotation & approval', 'SPK dan addendum', 'Milestone & deliverable', 'Final work & BAST'], visual: <VProject /> },
  { id: 'field', icon: HardHat, title: 'Field Operations', sub: 'Progress lapangan tanpa jeda', num: '02 / 04', head: <>Pantau kondisi lapangan<br />tanpa menunggu.</>, desc: 'Daily report, foto lapangan, kendala, dan progres aktual terkumpul dalam satu sumber data yang mudah dipahami manajemen.', points: ['Daily construction report', 'Dokumentasi foto', 'S-Curve & working method', 'Actual vs planned progress'], visual: <VField /> },
  { id: 'finance', icon: Wallet, title: 'Cost Control & Finance', sub: 'Biaya terukur, keputusan lebih cepat', num: '03 / 04', head: <>Kendalikan anggaran<br />sebelum terlambat.</>, desc: 'Setiap pengeluaran dapat ditelusuri ke proyek, anggaran, dokumen pendukung, dan status persetujuannya.', points: ['Budget vs realisasi', 'Payment request', 'Invoice & collection', 'Laporan laba rugi'], visual: <VFinance /> },
  { id: 'people', icon: Users, title: 'HRM & Payroll', sub: 'Tim yang terkelola dengan baik', num: '04 / 04', head: <>Tim yang terkelola,<br />proyek yang bergerak.</>, desc: 'Hubungkan kehadiran, izin, lembur, tunjangan, kinerja, dan payroll untuk keputusan SDM yang lebih objektif.', points: ['Absensi & jadwal kerja', 'Field worker database', 'KPI & performance', 'Slip gaji digital'], visual: <VPeople /> },
];

export function Features() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = tabs[idx];
  const next = () => setIdx((i) => (i + 1) % tabs.length);

  return (
    <section className="fx-sec" id="fitur">
      <div className="section-wrap">
        <motion.div className="fx-head" initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease }}>
          <span className="eyebrow orange-text">02 — SATU PLATFORM</span>
          <h2>Semua yang dibutuhkan<br /><em>untuk bergerak maju.</em></h2>
          <p>Dari penawaran hingga serah terima, setiap proses terhubung dalam satu alur kerja yang jelas.</p>
        </motion.div>

        <div className="fx-tabs" role="tablist">
          {tabs.map((x, i) => {
            const Icon = x.icon;
            return (
              <button key={x.id} role="tab" aria-selected={i === idx} className={`fx-tab ${i === idx ? 'on' : ''}`} onClick={() => setIdx(i)}>
                {i === idx && <motion.span layoutId="fx-pill" className="fx-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <Icon size={16} /><span className="fx-label">{x.title}</span>
              </button>
            );
          })}
        </div>
        <div className="fx-timer"><i key={idx} className={paused ? 'paused' : ''} onAnimationEnd={next} /></div>

        <motion.div className="fx-panel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease }}>
          <AnimatePresence mode="wait">
            <motion.div key={t.id} className="fx-body" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <div className="fx-copy">
                <div className="fx-kicker"><b>{t.num}</b>{t.sub}</div>
                <h3>{t.head}</h3>
                <p>{t.desc}</p>
                <div className="fx-points">{t.points.map((p) => <span key={p}><Check size={12} />{p}</span>)}</div>
                <a href="#demo" className="text-link fx-link">Pelajari lebih lanjut <ArrowRight size={16} /></a>
              </div>
              <div className="fx-stage">{t.visual}</div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}