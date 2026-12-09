import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate, useInView, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowRight, Sparkles, TrendingUp, ShieldCheck, Check, Wallet, Camera } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

function CountUp({ to, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', delay: 0.5, onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return <span ref={ref}>{prefix}{v.toFixed(decimals).replace('.', ',')}{suffix}</span>;
}

function Word({ children, i }) {
  const reduce = useReducedMotion();
  return (
    <span className="hx-mask">
      <motion.span style={{ display: 'inline-block' }} initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.75, delay: 0.12 + i * 0.09, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

function Tilt({ children }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const move = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const leave = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div className="hx-tilt" onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
      {children}
    </motion.div>
  );
}

const feed = [
  { t: 'Progress diperbarui', m: 'Menara Aruna · baru saja', v: '+4,8%', c: 'blue', icon: <Check size={15} /> },
  { t: 'Payment request disetujui', m: 'Residensial Cendana · 1 jam lalu', v: 'Rp 240jt', c: 'yellow', icon: <Wallet size={15} /> },
  { t: 'Daily report terkirim', m: 'Jembatan Kalibaru · 3 jam lalu', v: '12 foto', c: 'blue', icon: <Camera size={15} /> },
];

function Feed() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % feed.length), 3200);
    return () => clearInterval(t);
  }, []);
  const f = feed[i];
  return (
    <div className="hx-feed">
      <div className="hx-feed-head"><span>Aktivitas terbaru</span><a href="#fitur">Lihat semua →</a></div>
      <div className="hx-feed-body">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="hx-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.35 }}>
            <span className={`hx-ico ${f.c}`}>{f.icon}</span>
            <div><strong>{f.t}</strong><small>{f.m}</small></div>
            <b>{f.v}</b>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const actual = 'M0 128 C70 122 110 108 165 112 S235 84 290 88 S355 62 415 64 S465 36 500 30';

function Dashboard() {
  return (
    <Tilt>
      <div className="hx-card">
        <div className="hx-top">
          <div>
            <small>OVERVIEW</small>
            <h3>Selamat pagi, Arif <Sparkles size={15} className="hx-spark" /></h3>
          </div>
          <span className="hx-live"><i /> Live</span>
        </div>

        <div className="hx-metrics">
          <div className="hx-m"><span>Proyek aktif</span><b><CountUp to={24} /></b><small>↗ 12,5%</small></div>
          <div className="hx-m"><span>Budget terpakai</span><b><CountUp to={8.4} decimals={1} prefix="Rp " suffix="M" /></b><small>↗ 4,2%</small></div>
          <div className="hx-m"><span>On-track</span><b><CountUp to={87} suffix="%" /></b><small>↗ 8,1%</small></div>
        </div>

        <div className="hx-chart">
          <div className="hx-chart-head">
            <div><span>Progress proyek</span><strong>Performa portofolio</strong></div>
            <span className="hx-legend"><i /> Aktual <i className="gray" /> Target</span>
          </div>
          <svg viewBox="0 0 500 150" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="hxArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1f4fd8" stopOpacity=".28" />
                <stop offset="1" stopColor="#1f4fd8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hxLine" x1="0" x2="1">
                <stop offset="0" stopColor="#1f4fd8" />
                <stop offset="1" stopColor="#4f7cff" />
              </linearGradient>
            </defs>
            <path d="M0 128 C80 118 120 104 170 98 S245 80 290 72 S365 52 415 40 S465 26 500 20" className="hx-target" />
            <motion.path d={`${actual} L500 150 L0 150 Z`} fill="url(#hxArea)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} />
            <motion.path d={actual} className="hx-actual" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 1.8, ease: 'easeInOut' }} />
            <circle className="hx-ring" cx="500" cy="30" r="6" />
            <motion.circle className="hx-dot" cx="500" cy="30" r="6" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.3, type: 'spring' }} />
          </svg>
          <div className="hx-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></div>
        </div>

        <Feed />
      </div>
    </Tilt>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({ initial: reduce ? false : { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } });
  return (
    <section className="hx section-wrap">
      <div className="hx-bg" aria-hidden="true"><i /><i /><i /></div>

      <div className="hx-copy">
        <motion.div className="hx-badge" {...fade(0)}>
          <span className="pulse-dot" /> Platform operasi konstruksi terpadu <ArrowRight size={14} />
        </motion.div>

        <h1 className="hx-title">
          <span className="hx-line">{['Bangun', 'lebih', 'baik.'].map((w, i) => <Word key={w} i={i}>{w}</Word>)}</span>
          <span className="hx-line hx-line2">{['Kelola', 'lebih', 'cerdas.'].map((w, i) => <Word key={w} i={i + 3}>{w}</Word>)}</span>
        </h1>

        <motion.p className="hx-p" {...fade(0.55)}>
          ERP konstruksi untuk mengendalikan proyek dari kontrak hingga serah terima. Satukan proyek, keuangan, lapangan, procurement, dan SDM dalam satu sistem.
        </motion.p>

        <motion.div className="hx-actions" {...fade(0.7)}>
          <a className="button button-primary" href="#demo">Jadwalkan Demo <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#fitur">Jelajahi fitur <ArrowRight size={16} /></a>
        </motion.div>

        <motion.div className="hx-proof" {...fade(0.85)}>
          <span className="avatars"><b>R</b><b>A</b><b>+</b></span>
          <span>Dipercaya tim konstruksi<br /><strong>untuk bekerja lebih terhubung</strong></span>
        </motion.div>
      </div>

      <motion.div className="hx-visual" initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.3, ease }}>
        <Dashboard />
        <motion.div className="hx-float hx-f1" animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <span className="hx-fi green"><ShieldCheck size={16} /></span>
          <div><small>Project health</small><strong>Semua terkendali</strong></div>
          <b>92%</b>
        </motion.div>
        <motion.div className="hx-float hx-f2" animate={reduce ? undefined : { y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
          <span className="hx-fi yellow"><TrendingUp size={16} /></span>
          <div><small>Efisiensi biaya</small><strong>+18,4%</strong></div>
        </motion.div>
      </motion.div>
    </section>
  );
}

const logos = ['ARCHLINE', 'BUILDERS', 'RuangRaya', 'GEOMETRA', 'KARYA∞', 'Bumi Konstruksi', 'Citra Graha'];

export function Trust() {
  return (
    <div className="hx-trust section-wrap">
      <p>Satu sumber data untuk tim yang membangun masa depan</p>
      <div className="hx-marquee">
        <div className="hx-track">
          {[0, 1].map((k) => (
            <div className="hx-set" key={k} aria-hidden={k === 1}>
              {logos.map((l) => <b key={l + k}>{l}</b>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}