import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { ArrowUpRight, ArrowRight, Check, Menu, X } from 'lucide-react';
import '../styles.css';
import { Hero, Trust } from './Hero.jsx';
import './modern.css';
import { Problems } from './Problems.jsx';
import './problems.css';

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const transition = { duration: 0.65, ease: 'easeOut' };

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`${className} ${reduce ? '' : 'motion-reveal'}`}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.12 }}
      variants={reveal}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.div>
  );
}

const features = {
  project: { number: '01 / 04', title: <>Kelola siklus proyek<br />dengan percaya diri.</>, desc: 'Semua tahapan proyek terdokumentasi dalam satu alur, sehingga tidak ada informasi penting yang hilang saat proyek berpindah dari sales ke operasional.', points: ['Quotation & approval', 'SPK dan addendum', 'Milestone & deliverable', 'Final work & BAST'] },
  field: { number: '02 / 04', title: <>Pantau kondisi lapangan<br />tanpa menunggu.</>, desc: 'Daily report, foto lapangan, kendala, dan progres aktual terkumpul dalam satu sumber data yang mudah dipahami manajemen.', points: ['Daily construction report', 'Dokumentasi foto', 'S-Curve & working method', 'Actual vs planned progress'] },
  finance: { number: '03 / 04', title: <>Kendalikan anggaran<br />sebelum terlambat.</>, desc: 'Setiap pengeluaran dapat ditelusuri ke proyek, anggaran, dokumen pendukung, dan status persetujuannya.', points: ['Budget vs realisasi', 'Payment request', 'Invoice & collection', 'Laporan laba rugi'] },
  people: { number: '04 / 04', title: <>Tim yang terkelola,<br />proyek yang bergerak.</>, desc: 'Hubungkan kehadiran, izin, lembur, tunjangan, kinerja, dan payroll untuk keputusan SDM yang lebih objektif.', points: ['Absensi & jadwal kerja', 'Field worker database', 'KPI & performance', 'Slip gaji digital'] },
};

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Fitur', '#fitur'], ['Cara Kerja', '#alur'], ['Untuk Siapa', '#untuk-siapa'], ['FAQ', '#faq']];
  return (
    <header className="navbar">
      <a className="brand" href="#top"><span className="brand-mark">N</span><span>Nusa<span>Build</span></span></a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="button button-small button-primary nav-cta" href="#demo">Jadwalkan Demo <ArrowUpRight size={17} /></a>
      <button className="menu-toggle" aria-label="Buka menu" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
    </header>
  );
}

function Intro({ eyebrow, children, text, centered = false }) {
  return (
    <div className={`section-intro ${centered ? 'centered' : ''}`}>
      <span className="eyebrow orange-text">{eyebrow}</span>
      <h2>{children}</h2>
      <p>{text}</p>
    </div>
  );
}

function Features() {
  const [active, setActive] = useState('project');
  const item = features[active];
  const tabs = [
    ['project', 'Project Management', 'Dari kontrak hingga serah terima'],
    ['field', 'Field Operations', 'Progress lapangan tanpa jeda'],
    ['finance', 'Cost Control & Finance', 'Biaya terukur, keputusan lebih cepat'],
    ['people', 'HRM & Payroll', 'Tim yang terkelola dengan baik'],
  ];
  return (
    <section className="feature-section" id="fitur">
      <Reveal className="section-intro centered">
        <Intro centered eyebrow="02 — SATU PLATFORM" text="Dari penawaran hingga serah terima, setiap proses terhubung dalam satu alur kerja yang jelas.">
          Semua yang dibutuhkan<br /><em>untuk bergerak maju.</em>
        </Intro>
      </Reveal>
      <Reveal className="feature-layout">
        <div className="feature-tabs">
          {tabs.map(([id, title, sub], index) => (
            <motion.button whileHover={{ x: 4 }} className={`feature-tab ${active === id ? 'active' : ''}`} onClick={() => setActive(id)} key={id}>
              <span>0{index + 1}</span><strong>{title}</strong><small>{sub}</small><ArrowRight size={18} />
            </motion.button>
          ))}
        </div>
        <motion.div className="feature-detail" key={active} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={transition}>
          <div className="feature-copy">
            <span className="feature-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="feature-points">
              {item.points.map((point) => <span key={point}><Check size={12} /> {point}</span>)}
            </div>
            <a href="#demo" className="text-link">Pelajari lebih lanjut <ArrowRight size={18} /></a>
          </div>
          <Timeline />
        </motion.div>
      </Reveal>
    </section>
  );
}

function Timeline() {
  const steps = [
    ['✓', 'Quotation disetujui', 'Sales · 02 Mei 2024', 'done'],
    ['✓', 'SPK & kontrak dibuat', 'Legal · 05 Mei 2024', 'done'],
    ['↗', 'Pelaksanaan proyek', 'Project team · Sedang berjalan', 'current'],
    ['○', 'Serah terima', 'Menunggu penyelesaian', ''],
  ];
  return (
    <div className="feature-art">
      <div className="art-header"><span>PROJECT TIMELINE</span><b>● LIVE</b></div>
      <div className="timeline">
        {steps.map(([icon, title, sub, type]) => (
          <div className={`timeline-item ${type}`} key={title}>
            <i>{icon}</i>
            <span><strong>{title}</strong><small>{sub}</small></span>
            {type === 'current' && <b>68%</b>}
          </div>
        ))}
      </div>
      <div className="art-progress">
        <span>Overall progress</span>
        <strong>68% <small>+8.2% vs bulan lalu</small></strong>
        <div><i /></div>
      </div>
    </div>
  );
}

function Flow() {
  const items = [
    ['01', 'Sales', <>Prospek &<br />quotation</>],
    ['02', 'Project', <>SPK &<br />pelaksanaan</>],
    ['03', 'Procurement', <>Material &<br />vendor</>],
    ['04', 'Field Ops', <>Progress &<br />dokumentasi</>],
    ['05', 'Finance', <>Billing &<br />collection</>],
    ['06', 'HR & Payroll', <>Tim &<br />kinerja</>],
  ];
  return (
    <section className="flow-section" id="alur">
      <div className="section-wrap">
        <Reveal className="flow-head">
          <div>
            <span className="eyebrow orange-text">03 — SATU DATA UNTUK SEMUA DIVISI</span>
            <h2>Satu alur. <em>Tanpa putus.</em></h2>
          </div>
          <p>Data tidak berhenti di satu divisi. Setiap proses menjadi fondasi untuk proses berikutnya.</p>
        </Reveal>
        <Reveal className="flow-line">
          {items.map(([num, title, desc]) => (
            <div className="flow-item" key={title}><i>{num}</i><b>{title}</b><span>{desc}</span></div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function DashboardSection() {
  const bars = [35, 48, 42, 61, 54, 78, 68, 91, 82, 97, 88, 100];
  return (
    <section className="dashboard-section section-wrap">
      <Reveal className="dashboard-copy">
        <Intro eyebrow="04 — DASHBOARD MANAJEMEN" text="Dari satu dashboard, manajemen dapat melihat area yang membutuhkan perhatian dan menentukan tindakan berikutnya dengan lebih cepat.">
          Lihat kondisi bisnis<br /><em>tanpa menunggu rekap.</em>
        </Intro>
        <a href="#demo" className="button button-primary">Lihat cara kerjanya <ArrowUpRight size={17} /></a>
      </Reveal>
      <Reveal className="insight-card" delay={0.12}>
        <div className="insight-top"><span>PORTFOLIO INSIGHT</span><b>Mei 2024⌄</b></div>
        <h3>Performa portofolio</h3>
        <div className="insight-big">Rp 42,8M <small>+12.8% ↗</small></div>
        <div className="bar-chart">
          {bars.map((height, i) => <i className={i === 7 ? 'highlight' : ''} style={{ height: `${height}%` }} key={i} />)}
        </div>
        <div className="bar-label"><span>Jun '23</span><span>Mei '24</span></div>
        <div className="insight-stats">
          <span><i className="green-dot" />Revenue <b>Rp 42,8M</b></span>
          <span><i className="orange-dot" />Cost <b>Rp 28,2M</b></span>
        </div>
      </Reveal>
    </section>
  );
}

function Audience() {
  const cards = [
    ['▦', 'Kontraktor umum', 'Kelola banyak proyek dan tim dalam satu pandangan menyeluruh.'],
    ['⌂', 'Developer properti', 'Hubungkan proyek, biaya, vendor, dan progres pembangunan.'],
    ['⌁', 'Kontraktor spesialis', 'Fokus pada pekerjaan berkualitas dengan operasional yang rapi.'],
    ['⊞', 'Perusahaan MEP & fit-out', 'Pastikan setiap detail pekerjaan dan material terkendali.'],
  ];
  return (
    <section className="audience" id="untuk-siapa">
      <div className="section-wrap">
        <Reveal>
          <Intro centered eyebrow="05 — DIBUAT UNTUK ANDA" text="Apapun skala dan spesialisasi Anda, NusaBuild mengikuti cara kerja bisnis konstruksi Anda.">
            Dibangun untuk bisnis<br /><em>yang terus bertumbuh.</em>
          </Intro>
        </Reveal>
        <Reveal className="audience-grid">
          {cards.map(([icon, title, text]) => (
            <div key={title}><span className="audience-icon">{icon}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Implementation() {
  const steps = [
    ['01', 'Konsultasi', 'Pahami kebutuhan bisnis Anda.'],
    ['02', 'Pemetaan', 'Petakan proses kerja saat ini.'],
    ['03', 'Konfigurasi', 'Sesuaikan sistem dengan proses.'],
    ['04', 'Migrasi', 'Pindahkan data dengan aman.'],
    ['05', 'Pelatihan', 'Siapkan tim untuk mulai bekerja.'],
    ['06', 'Go-live', 'Pendampingan saat operasional.'],
  ];
  return (
    <section className="implementation section-wrap">
      <Reveal>
        <Intro eyebrow="06 — IMPLEMENTASI" text="Kami mendampingi Anda dari konsultasi pertama hingga sistem siap digunakan oleh seluruh tim.">
          Mulai dalam<br /><em>enam langkah sederhana.</em>
        </Intro>
      </Reveal>
      <Reveal className="steps">
        {steps.map(([num, title, text]) => (
          <div key={num}><b>{num}</b><h3>{title}</h3><p>{text}</p></div>
        ))}
      </Reveal>
    </section>
  );
}

function FAQ() {
  const questions = [
    ['Apakah NusaBuild cocok untuk perusahaan kecil dan besar?', 'Ya. Modul dapat disesuaikan dengan skala perusahaan, jumlah proyek, struktur organisasi, dan kebutuhan operasional Anda.'],
    ['Apakah bisa mengelola banyak proyek sekaligus?', 'Dashboard portofolio membantu Anda memantau banyak proyek, progres, budget, dan risiko dari satu tempat.'],
    ['Apakah tersedia modul payroll dan absensi?', 'Tersedia. Data absensi, izin, lembur, tunjangan proyek, hingga slip gaji terhubung dalam satu alur.'],
    ['Apakah data dapat diimpor dari Excel?', 'Tim implementasi kami membantu proses migrasi data agar transisi berjalan aman dan terarah.'],
    ['Berapa lama proses implementasinya?', 'Durasi bergantung pada cakupan modul dan kompleksitas proses. Kami akan menyusun timeline setelah konsultasi kebutuhan.'],
  ];
  return (
    <section className="faq" id="faq">
      <div className="section-wrap faq-inner">
        <Reveal>
          <Intro centered eyebrow="07 — PERTANYAAN UMUM">Masih punya<br /><em>pertanyaan?</em></Intro>
        </Reveal>
        <Reveal className="faq-list">
          {questions.map(([question, answer], i) => (
            <details open={i === 0} key={question}>
              <summary>{question}<span>+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta section-wrap" id="demo">
      <div className="cta-glow" />
      <span className="eyebrow">SIAP UNTUK LANGKAH BERIKUTNYA?</span>
      <h2>Bangun masa depan<br /><em>yang lebih terintegrasi.</em></h2>
      <p>Diskusikan kebutuhan perusahaan Anda bersama tim kami dan temukan konfigurasi ERP yang paling sesuai.</p>
      <a className="button button-light" href="mailto:hello@nusabuild.id">Jadwalkan Demo Sekarang <ArrowUpRight size={17} /></a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#top"><span className="brand-mark">N</span><span>Nusa<span>Build</span></span></a>
      <p>ERP konstruksi untuk tim yang membangun masa depan.</p>
      <div>
        <a href="#fitur">Fitur</a>
        <a href="#alur">Cara Kerja</a>
        <a href="#faq">FAQ</a>
        <a href="mailto:hello@nusabuild.id">Kontak</a>
      </div>
      <small>© 2024 NusaBuild. Built for builders.</small>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true });
    return () => lenis.destroy();
  }, []);

  return (
    <>
      <div className="noise" />
      <Header />
      <main id="top">
        <Hero />
        <Trust />
        <Problems />
        <Features />
        <Flow />
        <DashboardSection />
        <Audience />
        <Implementation />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);