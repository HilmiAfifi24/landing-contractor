import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { ArrowUpRight, Menu, X, Moon, Sun, ClipboardList, Workflow, Settings2, Database, GraduationCap, Rocket, CircleHelp, Check, ArrowRight, Mail, MapPin, Globe, MessageCircle } from 'lucide-react';
import '../styles.css';
import { Hero, Trust } from './Hero.jsx';
import './modern.css';
import { Problems } from './Problems.jsx';
import './problems.css';
import { Features } from './Features.jsx';
import './features.css';
import { Flow } from './Flow.jsx';
import './flow.css';
import { Dashboard as ModernDashboard } from './Dashboard.jsx';
import { Audience as ModernAudience } from './Audience.jsx';
import './sections.css';
import './dark.css';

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

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const links = [['Fitur', '#fitur'], ['Cara Kerja', '#alur'], ['Untuk Siapa', '#untuk-siapa'], ['FAQ', '#faq']];
  return (
    <header className="navbar">
      <a className="brand" href="#top"><span className="brand-mark">N</span><span>Nusa<span>Build</span></span></a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="theme-toggle" type="button" aria-label={theme === 'dark' ? 'Aktifkan light mode' : 'Aktifkan dark mode'} aria-pressed={theme === 'dark'} onClick={onToggleTheme}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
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
    ['01', 'Konsultasi', 'Pahami kebutuhan bisnis Anda.', ClipboardList],
    ['02', 'Pemetaan', 'Petakan proses kerja saat ini.', Workflow],
    ['03', 'Konfigurasi', 'Sesuaikan sistem dengan proses.', Settings2],
    ['04', 'Migrasi', 'Pindahkan data dengan aman.', Database],
    ['05', 'Pelatihan', 'Siapkan tim untuk mulai bekerja.', GraduationCap],
    ['06', 'Go-live', 'Pendampingan saat operasional.', Rocket],
  ];
  return (
    <section className="implementation-modern" id="implementasi">
      <div className="section-wrap">
        <Reveal className="implementation-head">
          <div><span className="eyebrow orange-text">06 — IMPLEMENTASI</span><h2>Mulai dengan langkah<br /><em>yang terarah.</em></h2></div>
          <p>Kami mendampingi Anda dari konsultasi pertama hingga sistem siap digunakan oleh seluruh tim. Tidak ada proses yang terlewat.</p>
        </Reveal>
        <Reveal className="implementation-visual" delay={.1}>
          <div className="implementation-line" />
          {steps.map(([num, title, text, Icon], index) => (
            <div className={`implementation-step step-${index + 1}`} key={num}>
              <div className="step-node"><Icon size={19} /><span>{num}</span></div>
              <div className="step-content"><span className="step-kicker">PHASE {num}</span><h3>{title}</h3><p>{text}</p><small><Check size={12} /> Didampingi tim NusaBuild</small></div>
            </div>
          ))}
          <div className="implementation-badge"><span><Check size={16} /></span><div><small>READY TO BUILD</small><strong>Operasional lebih siap</strong></div></div>
        </Reveal>
      </div>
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
    <section className="faq-modern" id="faq">
      <div className="section-wrap faq-modern-inner">
        <Reveal className="faq-modern-copy">
          <span className="faq-orb"><CircleHelp size={28} /></span><span className="eyebrow orange-text">07 — PERTANYAAN UMUM</span>
          <h2>Masih punya<br /><em>pertanyaan?</em></h2><p>Temukan jawaban singkat tentang implementasi, fitur, dan cara NusaBuild mendukung operasional konstruksi Anda.</p>
          <a className="faq-contact" href="mailto:satya@morrusdigitalconnecting.com">Butuh jawaban lain? <strong>Hubungi kami <ArrowUpRight size={15} /></strong></a>
        </Reveal>
        <Reveal className="faq-modern-list" delay={.1}>
          {questions.map(([question, answer], i) => (
            <details open={i === 0} key={question}>
              <summary><span className="faq-number">0{i + 1}</span><strong>{question}</strong><span className="faq-plus">+</span></summary>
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
    <section className="cta-modern section-wrap" id="demo">
      <div className="cta-grid" /><div className="cta-orb cta-orb-one" /><div className="cta-orb cta-orb-two" />
      <Reveal className="cta-modern-content">
        <span className="cta-kicker"><i /> SIAP UNTUK LANGKAH BERIKUTNYA?</span>
        <h2>Bangun masa depan<br /><em>yang lebih terintegrasi.</em></h2>
        <p>Diskusikan kebutuhan perusahaan Anda bersama tim kami dan temukan konfigurasi ERP yang paling sesuai.</p>
        <div className="cta-actions"><a className="button cta-primary" href="mailto:satya@morrusdigitalconnecting.com">Jadwalkan Demo Sekarang <ArrowUpRight size={17} /></a><a className="cta-secondary" href="#fitur">Jelajahi platform <ArrowRight size={16} /></a></div>
        <div className="cta-proof"><span><Check size={13} /> Konsultasi tanpa biaya</span><span><Check size={13} /> Demo sesuai proses Anda</span><span><Check size={13} /> Tanpa komitmen</span></div>
      </Reveal>
      <div className="cta-float cta-float-one"><span>24</span><small>Proyek aktif<br /><b>dalam kendali</b></small></div>
      <div className="cta-float cta-float-two"><Check size={16} /><small>Siap implementasi</small></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer-modern">
      <div className="section-wrap footer-main">
        <div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark">N</span><span>Nusa<span>Build</span></span></a><p>ERP konstruksi untuk menghubungkan proyek, keuangan, lapangan, procurement, dan SDM dalam satu sistem.</p><div className="footer-social"><a href="#" aria-label="Website"><Globe size={16} /></a><a href="mailto:satya@morrusdigitalconnecting.com" aria-label="Hubungi kami"><MessageCircle size={16} /></a></div></div>
        <div className="footer-links"><div><strong>Platform</strong><a href="#fitur">Fitur</a><a href="#alur">Cara Kerja</a><a href="#implementasi">Implementasi</a></div><div><strong>Perusahaan</strong><a href="#untuk-siapa">Untuk Siapa</a><a href="#faq">FAQ</a><a href="#demo">Jadwalkan Demo</a></div></div>
        <div className="footer-contact"><strong>Mari bicara</strong><p>Punya pertanyaan tentang operasional Anda?</p><a href="mailto:satya@morrusdigitalconnecting.com"><Mail size={15} /> satya@morrusdigitalconnecting.com</a><a href="https://wa.me/628218889961" target="_blank" rel="noreferrer"><MessageCircle size={15} /> +62 821-8889-961</a><span><MapPin size={15} /> Jakarta, Indonesia</span></div>
      </div>
      <div className="section-wrap footer-bottom"><span>© 2024 NusaBuild. Built for builders.</span><div><a href="#">Kebijakan Privasi</a><a href="#">Ketentuan Layanan</a><a href="#top">Kembali ke atas ↑</a></div></div>
    </footer>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('nusabuild-theme') || 'light');

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nusabuild-theme', theme);
  }, [theme]);

  return (
    <>
      <div className="noise" />
      <Header theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <main id="top">
        <Hero />
        <Trust />
        <Problems />
        <Features />
        <Flow />
        <ModernDashboard />
        <ModernAudience />
        <Implementation />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
