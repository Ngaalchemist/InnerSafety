import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Award, CalendarDays, Users } from "lucide-react";
import ngaPortrait from "@assets/nga-portrait.jpg";
import ngaEvent from "@assets/nga-event.jpg";

/** Ảnh chân dung (bên phải). Đổi sang ảnh khác chỉ cần sửa dòng này. */
const HERO_IMAGE = ngaPortrait;

const EASE = [0.22, 1, 0.36, 1] as const;

const FONT_ID = "font-beyond-fear-instructor";
function useInstructorFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Allura&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const STEPS = ["Nhận biết", "Thấu hiểu", "Trở về gốc rễ", "Lựa chọn lại", "Bước tới"];

const NAME_LETTERS = "NGA ALCHEMIST".split("");

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 17) % 92,
  size: 2 + (i % 3),
  dur: 9 + (i % 5) * 2.2,
  delay: -((i * 1.7) % 9),
  dx: (i % 2 ? 1 : -1) * (10 + (i % 4) * 8),
}));

const css = `
  .instructor-section {
    position: relative; overflow: hidden; isolation: isolate; color: #F5EFE7;
    padding: clamp(20px, 3vh, 36px) 0 clamp(40px, 5vw, 64px); background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .instructor-section, .instructor-section * { box-sizing: border-box; }
  .ins-shell { width: min(100% - clamp(32px, 8vw, 150px), 1240px); margin-inline: auto; position: relative; z-index: 1; }

  /* ambient */
  .ins-ambient {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(ellipse 46% 34% at 18% 12%, rgba(125,65,126,.2), transparent 74%),
      radial-gradient(ellipse 44% 36% at 86% 30%, rgba(221,146,65,.15), transparent 76%),
      radial-gradient(ellipse 50% 30% at 50% 92%, rgba(221,146,65,.1), transparent 76%);
    animation: ins-breathe 12s ease-in-out infinite;
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000 160px, #000 calc(100% - 160px), transparent);
    mask-image: linear-gradient(to bottom, transparent, #000 160px, #000 calc(100% - 160px), transparent);
  }
  .ins-particle {
    position: absolute; border-radius: 50%; background: #FFDC96; opacity: 0;
    box-shadow: 0 0 8px rgba(255,220,150,.8); animation: ins-rise linear infinite; will-change: transform, opacity;
  }

  /* ===== MỘT MÀN HÌNH: hero + câu chuyện ===== */
  .ins-screen {
    display: flex;
    flex-direction: column;
    gap: 0;
    min-height: 0;
    padding-top: 0;
  }

  /* HERO: chữ trái, ảnh phải */
  .ins-hero {
    display: grid;
    grid-template-columns: minmax(0,1.18fr) minmax(360px,.82fr);
    gap: clamp(24px, 3vw, 42px);
    align-items: stretch;
  }
  .ins-hero-text {
    order: 1;
    min-width: 0;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .ins-hero-photo {
    order: 2;
    width: 100%;
    max-width: 430px;
    justify-self: end;
    align-self: stretch;
  }
  .ins-portrait-wrap {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border-radius: 18px;
    border: 1px solid rgba(245,197,96,.24);
    -webkit-mask-image: none;
    mask-image: none;
  }
  .ins-portrait { width: 100%; height: 108%; display: block; object-fit: cover; object-position: center 18%; will-change: transform; }

  .ins-eyebrow {
    display: flex; align-items: center; justify-content: flex-start; gap: 14px;
    color: #F5C560; font-size: 12px; font-weight: 700; letter-spacing: .24em; text-transform: uppercase;
  }
  .ins-eyebrow i { display: block; flex: none; width: clamp(30px, 6vw, 90px); height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.9)); transform-origin: right; }
  .ins-eyebrow i:last-child { transform: scaleX(-1); transform-origin: left; }
  .ins-name {
    margin: clamp(6px, 1.4vh, 14px) 0 0; font-family: 'Source Serif 4', Georgia, serif; font-weight: 500;
    font-size: clamp(28px, min(4.2vw, 7.2vh), 58px); line-height: 1; letter-spacing: .04em; color: #F2CB7E;
    animation: ins-glow 5s ease-in-out infinite;
  }
  .ins-midrow { margin-top: clamp(14px, 1.8vh, 18px); }
  .ins-creds {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    text-align: left;
    margin-top: 12px;
  }
  .ins-creds svg { flex: none; color: #F5C560; margin-top: 2px; }
  .ins-creds div { display: grid; gap: 4px; }
  .ins-creds span {
    color: #F6EAD8;
    font-size: clamp(12.5px, 1vw, 15px);
    line-height: 1.35;
  }
  .ins-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    max-width: 620px;
    border: 1px solid rgba(245,197,96,.30);
    border-radius: 14px;
    background: rgba(245,197,96,.035);
  }
  .ins-stat { display: flex; align-items: center; justify-content: center; gap: 12px; padding: clamp(6px, 1.2vh, 11px) 12px; text-align: left; }
  .ins-stat + .ins-stat { border-left: 1px solid rgba(245,197,96,.3); }
  .ins-stat svg { flex: none; color: #F5C560; }
  .ins-stat-number { display: block; color: #F5C560; font: 600 clamp(22px, min(2.1vw, 4vh), 30px)/1.05 'Be Vietnam Pro', sans-serif; }
  .ins-stat-copy { display: block; margin-top: 2px; color: rgba(255,255,255,.85); font-size: clamp(11.5px, 1vw, 13px); line-height: 1.35; }
  .ins-hero-quote {
    margin: clamp(16px, 2vh, 20px) auto 0;
    max-width: 620px;
    color: #F6E0B6;
    text-align: center;
    font: italic 500 clamp(14px, min(1.25vw, 2.3vh), 18px)/1.5 'Source Serif 4', Georgia, serif;
    text-shadow: 0 0 12px rgba(245,197,96,.06);
  }

  /* STORY — dense two-column editorial block */
  .ins-story {
    max-width: none;
    margin: 24px 0 0;
    padding-top: 24px;
    border-top: 1px solid rgba(245,197,96,.20);
  }
  .ins-story-grid {
    display: grid;
    grid-template-columns: minmax(0,.95fr) minmax(0,1.05fr);
    gap: clamp(28px, 3.5vw, 50px);
    align-items: start;
  }
  .ins-story-title {
    position: relative;
    margin: 0;
    padding-left: 22px;
    max-width: 100%;
    color: #F4D288;
    font: italic 600 clamp(24px, min(2.4vw, 4vh), 34px)/1.32 'Source Serif 4', Georgia, serif;
    text-wrap: balance;
  }
  .ins-story-line {
    display: block;
    position: absolute;
    left: 0;
    top: 4px;
    bottom: 4px;
    width: 2px;
    transform-origin: top;
    background: linear-gradient(180deg, #F5C560, rgba(245,197,96,.18));
  }
  .ins-story-paras {
    max-width: none;
    margin-top: 0;
    padding-left: 22px;
    border-left: 1px solid rgba(245,197,96,.22);
  }
  .ins-story-paras p {
    margin: 0;
    color: rgba(255,255,255,.84);
    font-size: clamp(13.5px, min(1vw, 2vh), 15.5px);
    line-height: 1.68;
  }
  .ins-story-paras p + p { margin-top: 10px; }
  .ins-slant {
    display: block;
    width: 100%;
    margin-top: 20px;
    padding: 15px 22px;
    transform: none;
    border: 1px solid rgba(245,197,96,.25);
    border-left: 3px solid #E9BD62;
    border-radius: 10px;
    background: rgba(245,197,96,.035);
    box-shadow: none;
  }
  .ins-slant > div { transform: none; }
  .ins-slant .small {
    display: block;
    margin: 0 0 5px;
    color: rgba(246,218,155,.7);
    font: 500 11px/1.4 'Be Vietnam Pro', sans-serif;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .ins-slant .lead {
    display: block;
    margin: 0;
    color: #F6DA9B;
    font: italic 500 clamp(17px, min(1.5vw, 2.8vh), 21px)/1.45 'Source Serif 4', Georgia, serif;
  }
  .ins-story-bridge {
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px solid rgba(245,197,96,.16);
    max-width: 860px;
  }
  .ins-story-bridge p {
    margin: 0;
    color: rgba(255,255,255,.78);
    font-size: clamp(13.5px, 1vw, 15px);
    line-height: 1.7;
  }
  .ins-story-bridge p + p { margin-top: 6px; }
  .ins-story-bridge strong { color: #F3D28C; font-weight: 600; }

  /* METHOD */
  .ins-method { margin-top: clamp(40px, 5vw, 68px); text-align: center; }
  .ins-title-row { display: flex; align-items: center; gap: 24px; }
  .ins-title-row i { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.7)); transform-origin: right; }
  .ins-title-row i:last-child { transform: scaleX(-1); transform-origin: left; }
  .ins-title { margin: 0; color: #F4D9A0; font: 600 clamp(24px, 2.8vw, 38px)/1.2 'Source Serif 4', Georgia, serif; white-space: nowrap; }
  .ins-title sup { font-size: .45em; vertical-align: super; }
  .ins-method-intro, .ins-method-after { max-width: 860px; margin: 22px auto 0; color: rgba(255,255,255,.86); font-size: clamp(14.5px, 1.1vw, 17px); line-height: 1.8; }
  .ins-method-after strong, .ins-method-intro strong { color: #F6D88F; font-weight: 600; }
  .ins-chevrons { display: flex; align-items: stretch; margin: 30px 0 0; padding-left: 14px; filter: drop-shadow(0 8px 22px rgba(0,0,0,.35)); }
  .ins-chev {
    position: relative; flex: 1 1 0; min-width: 0; margin-left: -14px; min-height: 58px; cursor: default;
    background: linear-gradient(180deg, #E9BE62, #B9822E);
    clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%);
    transition: filter .35s ease;
  }
  .ins-chev:first-child { clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%); border-radius: 30px 0 0 30px; margin-left: -14px; }
  .ins-chev-in {
    position: absolute; inset: 1.5px; display: grid; place-items: center; padding: 0 30px;
    background: linear-gradient(180deg, rgba(58,36,42,.97), rgba(22,14,27,.98));
    clip-path: inherit; border-radius: inherit;
    color: #F5C560; font: 600 clamp(14px, 1.45vw, 19px)/1.2 'Source Serif 4', Georgia, serif;
    transition: background .35s ease;
  }
  .ins-chev:hover { filter: brightness(1.25); }
  .ins-chev.is-last { background: linear-gradient(180deg, #FFE7A8, #E2A94A); clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%); }
  .ins-chev.is-last .ins-chev-in { background: linear-gradient(180deg, #F7D589, #DDA549); color: #2A1A0E; clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%); }
  .ins-chev.is-last::after {
    content: ""; position: absolute; inset: 0; transform: translateX(-120%); pointer-events: none;
    background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%);
    animation: ins-sheen 5s ease-in-out infinite;
  }

  /* BOTTOM */
  .ins-bottom {
    position: relative; display: grid; grid-template-columns: minmax(0,.95fr) minmax(0,1.1fr);
    gap: clamp(24px, 4vw, 60px); align-items: center; margin-top: clamp(36px, 4.5vw, 64px); padding-top: clamp(26px, 3vw, 40px);
  }
  .ins-bottom::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.5), transparent); }
  .ins-photo-stage { perspective: 1100px; }
  .ins-photo {
    margin: 0; position: relative; overflow: hidden; aspect-ratio: 16 / 11; border-radius: 16px;
    border: 2px solid rgba(245,197,96,.75); box-shadow: 0 22px 60px rgba(0,0,0,.5), 0 0 34px rgba(245,197,96,.16);
  }
  .ins-photo img { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center 45%; }
  .ins-photo::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent 65%, rgba(12,8,17,.4)); }
  .ins-belief { position: relative; padding-left: clamp(16px, 2.4vw, 30px); }
  .ins-belief-line { position: absolute; left: 0; top: 4px; bottom: 4px; width: 2px; transform-origin: top; background: linear-gradient(180deg, #F5C560, rgba(245,197,96,.1)); }
  .ins-kicker { margin: 0 0 10px; color: #E9BD62; font-size: 12px; letter-spacing: .24em; font-weight: 700; text-transform: uppercase; }
  .ins-belief-lead { margin: 0; color: #F6E3BD; font: italic 600 clamp(22px, 2.4vw, 32px)/1.35 'Source Serif 4', Georgia, serif; }
  .ins-belief-rule { height: 1px; margin: 22px 0 18px; transform-origin: left; background: linear-gradient(90deg, rgba(245,197,96,.6), transparent); }
  .ins-closing { margin: 0; color: rgba(255,240,206,.9); font: italic 400 clamp(16px, 1.5vw, 20px)/1.6 'Source Serif 4', Georgia, serif; }
  .ins-closing .l2 { display: block; }
  .ins-sign { display: block; margin-top: 16px; color: #F2CB7E; font: 400 clamp(38px, 4vw, 56px)/1.1 'Allura', cursive; }
  .ins-tagline { display: block; margin-top: 10px; color: #E9BD62; font-size: 11.5px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; line-height: 1.8; }

  /* Ép phông serif / chữ ký: trang đang ghi đè font-family toàn cục nên cần !important */
  .instructor-section .ins-name,
  .instructor-section .ins-hero-quote,
  .instructor-section .ins-story-title,
  .instructor-section .ins-slant .small,
  .instructor-section .ins-slant .lead,
  .instructor-section .ins-title,
  .instructor-section .ins-chev-in,
  .instructor-section .ins-belief-lead,
  .instructor-section .ins-closing,
  .instructor-section .ins-closing * { font-family: 'Source Serif 4', Georgia, serif !important; }
  .instructor-section .ins-sign { font-family: 'Allura', cursive !important; }

  @keyframes ins-rise { 0% { opacity: 0; transform: translate3d(0,0,0); } 18% { opacity: .85; } 100% { opacity: 0; transform: translate3d(var(--dx), -240px, 0); } }
  @keyframes ins-breathe { 0%,100% { opacity: .85; } 50% { opacity: 1; } }
  @keyframes ins-glow { 0%,100% { text-shadow: 0 0 16px rgba(245,197,96,.2); } 50% { text-shadow: 0 0 36px rgba(245,197,96,.55); } }
  @keyframes ins-sheen { 0%,55% { transform: translateX(-120%); } 100% { transform: translateX(120%); } }

  @media (max-width: 1080px) {
    .ins-stats { width: 100%; }
  }
  @media (max-width: 960px) {
    .ins-shell { width: min(100% - 40px, 760px); }
    .ins-screen { min-height: 0; }
    .ins-hero { grid-template-columns: 1fr; }
    .ins-hero-text { text-align: center; }
    .ins-eyebrow { justify-content: center; }
    .ins-creds { justify-content: center; text-align: left; }
    .ins-hero-photo { order: -1; width: min(320px, 82%); margin-inline: auto; justify-self: center; }
    .ins-stats { margin-inline: auto; }
    .ins-story-grid { grid-template-columns: 1fr; gap: 18px; }
    .ins-story-paras { padding-left: 0; border-left: 0; }
    .ins-bottom { grid-template-columns: 1fr; }
    .ins-title { white-space: normal; text-align: center; }
  }
  @media (max-width: 700px) {
    .ins-chevrons { flex-direction: column; padding-left: 0; gap: 8px; filter: none; }
    .ins-chev, .ins-chev:first-child { margin-left: 0; clip-path: none; border-radius: 16px; min-height: 52px; }
    .ins-chev.is-last { clip-path: none; }
    .ins-chev-in, .ins-chev.is-last .ins-chev-in { clip-path: none; border-radius: 15px; }
    .ins-title-row i { display: none; }
  }
  @media (max-width: 600px) {
    .instructor-section { padding: 28px 0 44px; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-eyebrow { gap: 9px; font-size: 10px; letter-spacing: .16em; }
    .ins-stats { grid-template-columns: 1fr; }
    .ins-stat + .ins-stat { border-left: 0; border-top: 1px solid rgba(245,197,96,.3); }
    .ins-slant { padding: 16px 18px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .instructor-section *, .instructor-section *::before, .instructor-section *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
    .ins-particle { display: none; }
  }
`;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Hiện từng từ một, mờ → nét. */
function Words({ text }: { text: string }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
    >
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
          }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.9, ease: "easeOut", onUpdate: (l) => setV(Math.round(l)) });
    return () => controls.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

function DrawLine() {
  return (
    <motion.i
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE }}
    />
  );
}

export function InstructorSection() {
  useInstructorFonts();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["-7%", "0%"]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="instructor" ref={sectionRef} className="instructor-section">
        <style>{css}</style>
        <div className="ins-ambient" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="ins-particle"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                ["--dx" as string]: `${p.dx}px`,
              }}
            />
          ))}
        </div>

        <div className="ins-shell">
          {/* ===== MỘT MÀN HÌNH: hero + câu chuyện ===== */}
          <div className="ins-screen">
            <div className="ins-hero">
              <div className="ins-hero-text">
                <motion.div
                  className="ins-eyebrow"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                >
                  <DrawLine />
                  <span>Người đồng hành cùng bạn</span>
                  <DrawLine />
                </motion.div>

                <h1 className="ins-name" aria-label="NGA ALCHEMIST">
                  {NAME_LETTERS.map((ch, i) => (
                    <motion.span
                      key={i}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
                      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: EASE }}
                      style={{ display: "inline-block", whiteSpace: "pre" }}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </motion.span>
                  ))}
                </h1>

                <div className="ins-creds">
                  <Award size={22} aria-hidden="true" />
                  <div>
                    <span>Founder of Inner Safety Method™</span>
                    <span>Certified Hypnotherapist (CTAA Accredited)</span>
                  </div>
                </div>

                <motion.div
                  className="ins-midrow"
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.9, delay: 1.0, ease: EASE }}
                >
                  <div className="ins-stats">
                    <motion.div className="ins-stat" whileHover={{ y: -3 }}>
                      <Users size={30} aria-hidden="true" />
                      <div>
                        <span className="ins-stat-number"><CountUp to={500} suffix="+" /></span>
                        <span className="ins-stat-copy">khách hàng &amp; học viên<br />đã đồng hành</span>
                      </div>
                    </motion.div>
                    <motion.div className="ins-stat" whileHover={{ y: -3 }}>
                      <CalendarDays size={30} aria-hidden="true" />
                      <div>
                        <span className="ins-stat-number"><CountUp to={4} suffix="+ năm" /></span>
                        <span className="ins-stat-copy">thực hành &amp;<br />đồng hành 1:1</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                <Reveal delay={0.1}>
                  <p className="ins-hero-quote">
                    “Tôi không tạo ra Beyond Fear từ lý thuyết. Nó được hình thành từ hành trình cá nhân và hơn 4 năm đồng hành 1:1.”
                  </p>
                </Reveal>
              </div>

              <motion.div
                className="ins-hero-photo"
                initial={{ opacity: 0, x: 36 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: EASE }}
              >
                <div className="ins-portrait-wrap">
                  <motion.img
                    src={HERO_IMAGE}
                    alt="Nga Alchemist, người sáng lập Inner Safety Method"
                    className="ins-portrait"
                    style={{ y: portraitY }}
                  />
                </div>

              </motion.div>
            </div>

            <div className="ins-story">
              <div className="ins-story-grid">
                <Reveal>
                  <h3 className="ins-story-title">
                    <motion.span
                      className="ins-story-line"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: EASE }}
                      aria-hidden="true"
                    />
                    <Words text="Tôi cũng từng biết rất rõ mình muốn gì, nhưng vẫn chưa thể bước tới." />
                  </h3>
                </Reveal>
                <div className="ins-story-paras">
                  <Reveal delay={0.05}>
                    <p>
                      Sau những đổ vỡ trong gia đình, phá sản, nợ nần và những lần phải bắt đầu lại, tôi dành nhiều năm để tìm hiểu về bản thân và cách những khuôn mẫu bên trong ảnh hưởng đến lựa chọn của mình.
                    </p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p>
                      Nhưng ngay cả khi đã hiểu rất nhiều, tôi vẫn trì hoãn, tự nghi ngờ, né tránh việc xuất hiện và quay lại những lựa chọn mà tôi biết không còn phù hợp.
                    </p>
                  </Reveal>
                </div>
              </div>

              <Reveal delay={0.05}>
                <div className="ins-slant">
                  <div>
                    <span className="small">Tôi dần nhận ra:</span>
                    <span className="lead">
                      Khoảng cách giữa điều mình hiểu và cuộc sống mình thực sự sống thường nằm ở những khuôn mẫu mình vẫn đang lặp lại.
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="ins-story-bridge">
                  <p><strong>Có một thời điểm, học thêm không còn là câu trả lời.</strong></p>
                  <p>Điều cần thiết có thể chỉ đơn giản là nhìn rõ điều gì vẫn đang kéo mình về lựa chọn quen thuộc.</p>
                  <p><strong>Beyond Fear bắt đầu từ chính nơi đó.</strong></p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ===== METHOD ===== */}
          <div className="ins-method">
            <Reveal>
              <div className="ins-title-row">
                <DrawLine />
                <h2 className="ins-title">
                  Vì sao tôi tạo ra Beyond Fear<sup>™</sup>
                </h2>
                <DrawLine />
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="ins-method-intro">
                Từ hành trình của chính mình và hơn 4 năm đồng hành cùng khách hàng, tôi phát triển <strong>Inner Safety Method™</strong> — một phương pháp giúp nhìn vào những lớp nền phía sau hành vi: từ cơ thể, cảm xúc, niềm tin đến cách chúng ta sử dụng quyền lựa chọn của mình.
              </p>
            </Reveal>

            <div className="ins-chevrons">
              {STEPS.map((label, i) => (
                <motion.div
                  key={label}
                  className={`ins-chev${i === STEPS.length - 1 ? " is-last" : ""}`}
                  initial={{ opacity: 0, x: -30, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.12 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="ins-chev-in">{label}</div>
                </motion.div>
              ))}
            </div>

            <Reveal delay={0.05}>
              <p className="ins-method-after">
                <strong>Beyond Fear™</strong> là sự cô đọng của tiến trình này thành một hành trình 7 ngày, giúp bạn nhận diện những khuôn mẫu đang ảnh hưởng đến cách mình lựa chọn và từng bước xây dựng khả năng tự dẫn dắt.
              </p>
            </Reveal>
          </div>

          {/* ===== BOTTOM: ảnh talk + niềm tin ===== */}
          <div className="ins-bottom">
            <div className="ins-photo-stage">
              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: 28 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 9 }}
                whileHover={{ rotateY: 0, scale: 1.02 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.1, ease: EASE }}
                style={{ transformPerspective: 1100 }}
              >
                <motion.figure
                  className="ins-photo"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img src={ngaEvent} alt="Nga Alchemist chia sẻ trực tiếp với học viên tại một buổi talk" loading="lazy" />
                </motion.figure>
              </motion.div>
            </div>

            <div className="ins-belief">
              <motion.span
                className="ins-belief-line"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: EASE }}
                aria-hidden="true"
              />
              <Reveal>
                <p className="ins-kicker">Bởi tôi tin rằng:</p>
                <p className="ins-belief-lead">
                  Sự thay đổi thực sự bắt đầu khi những điều bạn hiểu về bản thân trở thành những lựa chọn bạn thực sự sống mỗi ngày.
                </p>
              </Reveal>

              <motion.div
                className="ins-belief-rule"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
                aria-hidden="true"
              />

              <p className="ins-closing">
                <Words text="“Nỗi sợ có thể vẫn xuất hiện." />
                <span className="l2">
                  <Words text="Nhưng bạn không cần để nó tự động quyết định thay mình.”" />
                </span>
              </p>

              <Reveal delay={0.1}>
                <span className="ins-sign">Nga Alchemist</span>
                <span className="ins-tagline">Tự dẫn dắt · Tự trao quyền · Tự tạo ra thực tại</span>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
