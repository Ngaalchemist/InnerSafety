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
import { Award, CalendarDays, Layers, Lightbulb, Mountain, Search, Split, Users } from "lucide-react";
import ngaPortrait from "@assets/nga-portrait.jpg";
import ngaEvent from "@assets/nga-event.jpg";

/** Ảnh chân dung bên trái (theo mẫu). Đổi sang ảnh khác chỉ cần sửa dòng này. */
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
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const STEPS = [
  { icon: Search, title: "Nhận biết", desc: "Nhìn rõ phản ứng quen thuộc" },
  { icon: Lightbulb, title: "Thấu hiểu", desc: "Hiểu điều nó đang cố bảo vệ" },
  { icon: Layers, title: "Trở về gốc rễ", desc: "Nhìn lại niềm tin và trải nghiệm đã hình thành" },
  { icon: Split, title: "Lựa chọn lại", desc: "Tạo một cách đáp lại khác" },
  { icon: Mountain, title: "Bước tới", desc: "Biến lựa chọn thành hành động cụ thể" },
];

const NAME_LETTERS = "NGA ALCHEMIST".split("");

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 17) % 92,
  size: 2 + (i % 3),
  dur: 9 + (i % 5) * 2.2,
  delay: -((i * 1.7) % 9),
  dx: ((i % 2 ? 1 : -1) * (10 + (i % 4) * 8)),
}));

const css = `
  .instructor-section {
    position: relative; overflow: hidden; isolation: isolate; color: #F5EFE7;
    padding: clamp(48px, 6vw, 96px) 0; background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .instructor-section, .instructor-section * { box-sizing: border-box; }
  .ins-shell { width: min(100% - clamp(32px, 8vw, 150px), 1280px); margin-inline: auto; position: relative; z-index: 1; }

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

  /* TOP COMPOSITION */
  .ins-top { display: grid; grid-template-columns: minmax(0,1.25fr) minmax(0,.95fr); gap: clamp(22px, 4vw, 56px); align-items: start; }
  .ins-left { position: sticky; top: 64px; order: 2; width: 100%; }
  .ins-right { order: 1; }
  .ins-portrait-wrap {
    position: relative; aspect-ratio: 4 / 5; overflow: hidden; border-radius: 26px;
    border: 1px solid rgba(245,197,96,.5); box-shadow: 0 22px 60px rgba(0,0,0,.45), 0 0 30px rgba(245,197,96,.1);
  }
  .ins-portrait-wrap::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, transparent 52%, rgba(14,9,20,.88) 100%);
  }
  .ins-portrait { width: 100%; height: 110%; display: block; object-fit: cover; object-position: center 20%; will-change: transform; }
  .ins-why-title {
    position: absolute; z-index: 2; left: 24px; right: 24px; bottom: 22px; margin: 0; padding-bottom: 16px;
    color: #F6E3BD; font: 500 clamp(24px, 2.5vw, 36px)/1.15 'Source Serif 4', Georgia, serif;
    text-shadow: 0 4px 24px rgba(0,0,0,.6);
  }
  .ins-why-title sup { font-size: .4em; vertical-align: super; }
  .ins-why-title-line {
    position: absolute; left: 0; bottom: 0; height: 1px; width: 82%; transform-origin: left;
    background: linear-gradient(90deg, rgba(245,197,96,.9), transparent);
  }

  .ins-right { min-width: 0; }
  .ins-head { text-align: center; }
  .ins-eyebrow {
    display: flex; align-items: center; justify-content: center; gap: 14px;
    color: #F5C560; font-size: 12px; font-weight: 700; letter-spacing: .24em; text-transform: uppercase;
  }
  .ins-eyebrow i { display: block; flex: none; width: clamp(30px, 6vw, 96px); height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.9)); transform-origin: right; }
  .ins-eyebrow i:last-child { transform: scaleX(-1); transform-origin: left; }
  .ins-name {
    margin: 18px 0 0; font-family: 'Source Serif 4', Georgia, serif; font-weight: 600;
    font-size: clamp(30px, 4.6vw, 64px); line-height: 1; letter-spacing: .05em; color: #F2CB7E;
    animation: ins-glow 5s ease-in-out infinite;
  }
  .ins-founder { margin: 14px 0 0; color: #F6EAD8; font: 400 clamp(17px, 1.7vw, 23px)/1.3 'Source Serif 4', Georgia, serif; }
  .ins-credential { margin: 10px 0 0; display: inline-flex; align-items: center; gap: 10px; color: #F0D9A8; font-size: clamp(13px, 1.05vw, 16px); font-weight: 500; }
  .ins-stats {
    display: grid; grid-template-columns: 1fr 1fr; margin-top: 22px; padding: 4px;
    border: 1px solid rgba(245,197,96,.32); border-radius: 16px;
    background: linear-gradient(120deg, rgba(245,197,96,.07), rgba(245,197,96,.02));
  }
  .ins-stat { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 14px 16px; text-align: left; }
  .ins-stat + .ins-stat { border-left: 1px solid rgba(245,197,96,.3); }
  .ins-stat svg { flex: none; color: #F5C560; }
  .ins-stat-number { display: block; color: #F5C560; font: 600 clamp(26px, 2.5vw, 34px)/1.05 'Source Serif 4', Georgia, serif; }
  .ins-stat-copy { display: block; margin-top: 3px; color: rgba(255,255,255,.85); font-size: 13px; line-height: 1.4; }
  .ins-hero-quote {
    margin: 22px auto 0; max-width: 720px; text-align: center; color: #F3DFB8;
    font: italic 400 clamp(16px, 1.55vw, 21px)/1.5 'Source Serif 4', Georgia, serif;
  }
  .ins-divider { display: flex; align-items: center; gap: 14px; margin: 20px 0 0; color: #F5C560; }
  .ins-divider i { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.7)); transform-origin: right; }
  .ins-divider i:last-child { transform: scaleX(-1); transform-origin: left; }
  .ins-divider span { font-size: 13px; animation: ins-twinkle 3s ease-in-out infinite; }

  .ins-story { position: relative; margin-top: 28px; padding-left: clamp(18px, 3vw, 34px); }
  .ins-story-line { position: absolute; left: 0; top: 0; bottom: 0; width: 1px; transform-origin: top; background: linear-gradient(180deg, rgba(245,197,96,.8), rgba(245,197,96,.1)); }
  .ins-story p { margin: 0; color: rgba(255,255,255,.85); font-size: clamp(14.5px, 1.1vw, 16.5px); line-height: 1.8; }
  .ins-story p + p, .ins-story .ins-insight + p { margin-top: 15px; }
  .ins-story strong { color: #F6D88F; font-weight: 600; }
  .ins-story-title { margin: 0; color: #F6DA9B; font: italic 500 clamp(21px, 2.1vw, 29px)/1.4 'Source Serif 4', Georgia, serif; }
  .ins-insight { margin: 20px 0; padding: 16px 18px; border-left: 2px solid #F5C560; background: linear-gradient(90deg, rgba(245,197,96,.12), transparent 90%); }
  .ins-insight .lead { color: #F6DA9B; font: italic 500 clamp(18px, 1.7vw, 24px)/1.45 'Source Serif 4', Georgia, serif; }
  .ins-insight p + p { margin-top: 8px; }

  /* METHOD */
  .ins-method { margin: clamp(46px, 6vw, 80px) 0 0; }
  .ins-method-head { display: flex; align-items: center; gap: 22px; margin-bottom: 24px; }
  .ins-method-head i { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.7)); transform-origin: right; }
  .ins-method-head i:last-child { transform: scaleX(-1); transform-origin: left; }
  .ins-pill {
    position: relative; overflow: hidden; padding: 10px 46px; text-align: center; color: #2A1A0E;
    font: 600 clamp(19px, 2.1vw, 29px)/1.2 'Source Serif 4', Georgia, serif;
    background: linear-gradient(180deg, #F8D78A, #D9A24A);
    clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%);
  }
  .ins-pill::after {
    content: ""; position: absolute; inset: 0; transform: translateX(-120%);
    background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.55) 50%, transparent 70%);
    animation: ins-sheen 5s ease-in-out infinite;
  }
  .ins-pill sup { font-size: .5em; }
  .ins-steps { display: flex; align-items: stretch; gap: 6px; }
  .ins-step {
    flex: 1 1 0; min-width: 0; padding: 20px 12px; text-align: center; border-radius: 18px; cursor: default;
    border: 1px solid rgba(245,197,96,.34); background: linear-gradient(155deg, rgba(48,30,40,.85), rgba(20,13,24,.92));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.1); transition: border-color .35s ease, box-shadow .35s ease;
  }
  .ins-step:hover { border-color: rgba(255,214,123,.9); box-shadow: 0 14px 34px rgba(236,172,84,.18), inset 0 1px 0 rgba(255,231,174,.14); }
  .ins-step-icon { display: inline-block; color: #F5C560; margin-bottom: 8px; animation: ins-float 5s ease-in-out infinite; }
  .ins-step h4 { margin: 0 0 6px; color: #F5C560; font: 600 clamp(15px, 1.4vw, 19px)/1.2 'Source Serif 4', Georgia, serif; }
  .ins-step p { margin: 0; color: rgba(255,255,255,.78); font-size: 13px; line-height: 1.45; }
  .ins-arrow { flex: none; align-self: center; color: #F5C560; font-size: 18px; }
  .ins-method-after { max-width: 800px; margin: 28px auto 0; text-align: center; }
  .ins-method-after p { margin: 0; color: rgba(255,255,255,.84); font-size: clamp(14.5px, 1.1vw, 17px); line-height: 1.8; }
  .ins-method-after p + p { margin-top: 8px; }
  .ins-method-after strong { color: #F6D88F; font-weight: 600; }
  .ins-method-after .em { color: #F6DA9B; font: italic 500 clamp(18px, 1.8vw, 25px)/1.5 'Source Serif 4', Georgia, serif; margin-top: 12px; }

  /* BOTTOM */
  .ins-bottom {
    display: grid; grid-template-columns: minmax(0,.92fr) minmax(0,1.2fr); gap: clamp(24px, 4vw, 60px);
    align-items: center; margin-top: clamp(44px, 6vw, 80px); padding-top: clamp(30px, 4vw, 48px); position: relative;
  }
  .ins-bottom::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.5), transparent); }
  .ins-photo-stage { perspective: 1100px; }
  .ins-photo {
    margin: 0; position: relative; overflow: hidden; aspect-ratio: 16 / 11; border-radius: 6px;
    border: 2px solid rgba(245,197,96,.75); box-shadow: 0 22px 60px rgba(0,0,0,.5), 0 0 34px rgba(245,197,96,.16);
    transform-origin: center;
  }
  .ins-photo img { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center 45%; }
  .ins-photo::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent 65%, rgba(12,8,17,.4)); }
  .ins-belief { position: relative; padding-left: clamp(16px, 2.4vw, 28px); }
  .ins-belief-line { position: absolute; left: 0; top: 4px; bottom: 4px; width: 2px; transform-origin: top; background: linear-gradient(180deg, #F5C560, rgba(245,197,96,.1)); }
  .ins-kicker { margin: 0 0 8px; color: #E9BD62; font-size: 11px; letter-spacing: .24em; font-weight: 700; text-transform: uppercase; }
  .ins-belief-lead { margin: 0; color: #F6E3BD; font: italic 500 clamp(22px, 2.5vw, 34px)/1.32 'Source Serif 4', Georgia, serif; }
  .ins-belief-copy { margin: 12px 0 0; color: rgba(255,255,255,.84); font-size: clamp(14.5px, 1.1vw, 17px); line-height: 1.75; }
  .ins-belief-copy.strong { color: #F6D88F; font-weight: 600; }
  .ins-method-before { max-width: 860px; margin: 0 auto 30px; text-align: center; }
  .ins-method-before p { margin: 0; color: rgba(255,255,255,.85); font-size: clamp(14.5px, 1.1vw, 17px); line-height: 1.8; }
  .ins-method-before strong { color: #F6D88F; font-weight: 600; }
  .ins-signature { margin-top: 24px; padding-top: 20px; border-top: 1px solid rgba(245,197,96,.3); }
  .ins-signature-name { display: block; color: #F2CB7E; font: italic 600 clamp(24px, 2.4vw, 34px)/1.2 'Source Serif 4', Georgia, serif; }
  .ins-signature-tag { display: block; margin-top: 8px; color: rgba(245,223,170,.85); font-size: 12px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; line-height: 1.7; }
  .ins-closing { margin: 22px 0 0; color: #F5D282; font: italic 600 clamp(19px, 2vw, 28px)/1.42 'Source Serif 4', Georgia, serif; }
  .ins-closing .l2 { display: block; color: #FFF0CE; }
  .ins-cred-row { display: flex; flex-wrap: wrap; align-items: center; margin-top: 24px; padding-top: 20px; border-top: 1px solid rgba(245,197,96,.3); }
  .ins-cred-row .ins-stat { justify-content: flex-start; padding: 6px 22px; }
  .ins-cred-row .ins-stat:first-child { padding-left: 0; }
  .ins-cred-text { color: #F6EAD8; font-size: 13px; line-height: 1.4; }
  .ins-cred-text b { display: block; font-weight: 700; }

  @keyframes ins-rise { 0% { opacity: 0; transform: translate3d(0,0,0); } 18% { opacity: .85; } 100% { opacity: 0; transform: translate3d(var(--dx), -240px, 0); } }
  @keyframes ins-breathe { 0%,100% { opacity: .85; } 50% { opacity: 1; } }
  @keyframes ins-glow { 0%,100% { text-shadow: 0 0 16px rgba(245,197,96,.2); } 50% { text-shadow: 0 0 36px rgba(245,197,96,.55); } }
  @keyframes ins-twinkle { 0%,100% { opacity: .5; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.25); } }
  @keyframes ins-sheen { 0%,55% { transform: translateX(-120%); } 100% { transform: translateX(120%); } }
  @keyframes ins-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

  @media (max-width: 960px) {
    .ins-shell { width: min(100% - 40px, 760px); }
    .ins-top { grid-template-columns: 1fr; }
    .ins-left { position: relative; top: 0; max-width: 340px; margin-inline: auto; width: 100%; order: -1; }
    .ins-steps { flex-direction: column; }
    .ins-arrow { transform: rotate(90deg); }
    .ins-bottom { grid-template-columns: 1fr; }
  }
  @media (max-width: 600px) {
    .instructor-section { padding: 44px 0; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-eyebrow { gap: 9px; font-size: 10px; letter-spacing: .16em; }
    .ins-stats { grid-template-columns: 1fr; }
    .ins-stat + .ins-stat { border-left: 0; border-top: 1px solid rgba(245,197,96,.3); }
    .ins-method-head i { display: none; }
    .ins-method-head { justify-content: center; }
    .ins-cred-row { flex-direction: column; align-items: flex-start; gap: 6px; }
    .ins-cred-row .ins-stat { padding: 6px 0; }
    .ins-cred-row .ins-stat + .ins-stat { border-left: 0; border-top: 0; }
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

function DrawLine({ className, origin }: { className?: string; origin?: "x" | "y" }) {
  return (
    <motion.i
      className={className}
      initial={origin === "y" ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={origin === "y" ? { scaleY: 1 } : { scaleX: 1 }}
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
  const portraitY = useTransform(scrollYProgress, [0, 1], ["-8%", "0%"]);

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
          {/* ===== TOP: portrait + header ===== */}
          <div className="ins-top">
            <motion.div
              className="ins-left"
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
              <h2 className="ins-why-title">
                <Words text="Vì sao tôi tạo ra" />
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                  style={{ display: "inline-block" }}
                >
                  Beyond Fear<sup>™</sup>
                </motion.span>
                <motion.span
                  className="ins-why-title-line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: 0.7, ease: EASE }}
                />
              </h2>
            </motion.div>

            <div className="ins-right">
              <div className="ins-head">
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

                <motion.p
                  className="ins-founder"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
                >
                  Founder of Inner Safety Method™
                </motion.p>
                <motion.p
                  className="ins-credential"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.12, ease: EASE }}
                >
                  <Award size={20} color="#F5C560" aria-hidden="true" />
                  Certified Hypnotherapist (CTAA Accredited)
                </motion.p>

                <motion.div
                  className="ins-stats"
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
                >
                  <motion.div className="ins-stat" whileHover={{ y: -3 }}>
                    <Users size={34} aria-hidden="true" />
                    <div>
                      <span className="ins-stat-number"><CountUp to={500} suffix="+" /></span>
                      <span className="ins-stat-copy">khách hàng &amp; học viên<br />đã đồng hành</span>
                    </div>
                  </motion.div>
                  <motion.div className="ins-stat" whileHover={{ y: -3 }}>
                    <CalendarDays size={34} aria-hidden="true" />
                    <div>
                      <span className="ins-stat-number"><CountUp to={4} suffix="+ năm" /></span>
                      <span className="ins-stat-copy">thực hành &amp;<br />đồng hành 1:1</span>
                    </div>
                  </motion.div>
                </motion.div>

                <Reveal delay={0.1}>
                  <p className="ins-hero-quote">
                    “Tôi không tạo ra Beyond Fear từ lý thuyết. Nó được hình thành từ hành trình cá nhân và hơn 4 năm đồng hành 1:1.”
                  </p>
                  <div className="ins-divider" aria-hidden="true">
                    <DrawLine />
                    <span>✦</span>
                    <DrawLine />
                  </div>
                </Reveal>
              </div>

              <div className="ins-story">
                <motion.span
                  className="ins-story-line"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: EASE }}
                  aria-hidden="true"
                />
                <Reveal>
                  <h3 className="ins-story-title">
                    Tôi cũng từng biết rất rõ mình muốn gì, nhưng vẫn trì hoãn, tự nghi ngờ và hết lần này đến lần khác quay về những lựa chọn cũ.
                  </h3>
                </Reveal>
                <Reveal delay={0.06}>
                  <p style={{ marginTop: 15 }}>
                    Sau những đổ vỡ trong gia đình, phá sản, nợ nần và những lần phải bắt đầu lại, tôi dành nhiều năm để tìm hiểu về bản thân và cách những khuôn mẫu bên trong ảnh hưởng đến lựa chọn của mình.
                  </p>
                </Reveal>
                <Reveal delay={0.06}>
                  <p style={{ marginTop: 15 }}>
                    Nhưng ngay cả khi đã hiểu rất nhiều, tôi vẫn trì hoãn, tự nghi ngờ, né tránh việc xuất hiện và quay lại những lựa chọn mà tôi biết không còn phù hợp.
                  </p>
                </Reveal>
                <Reveal delay={0.06}>
                  <div className="ins-insight">
                    <p>Tôi dần nhận ra:</p>
                    <p className="lead">
                      Khoảng cách giữa điều mình hiểu và cuộc sống mình thực sự sống thường nằm ở những khuôn mẫu mình vẫn đang lặp lại.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {/* ===== METHOD ===== */}
          <div className="ins-method">
            <Reveal className="ins-method-before">
              <p>
                Từ hành trình của chính mình và hơn 4 năm đồng hành cùng khách hàng, tôi phát triển <strong>Inner Safety Method™</strong> — một phương pháp giúp nhìn vào những lớp nền phía sau hành vi: từ cơ thể, cảm xúc, niềm tin đến cách chúng ta sử dụng quyền lựa chọn của mình.
              </p>
            </Reveal>
            <Reveal>
              <div className="ins-method-head">
                <DrawLine />
                <div className="ins-pill">
                  Inner Safety Method<sup>™</sup>
                </div>
                <DrawLine />
              </div>
            </Reveal>

            <div className="ins-steps">
              {STEPS.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} style={{ display: "contents" }}>
                  <motion.article
                    className="ins-step"
                    initial={{ opacity: 0, y: 34, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.12 }}
                    whileHover={{ y: -8 }}
                  >
                    <span className="ins-step-icon" style={{ animationDelay: `${i * 0.5}s` }}>
                      <Icon size={30} aria-hidden="true" />
                    </span>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </motion.article>
                  {i < STEPS.length - 1 && (
                    <motion.span
                      className="ins-arrow"
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1, x: [0, 5, 0] }}
                      viewport={{ once: true }}
                      transition={{ opacity: { delay: 0.3 + i * 0.12 }, x: { duration: 2.2, repeat: Infinity, delay: i * 0.25 } }}
                    >
                      →
                    </motion.span>
                  )}
                </div>
              ))}
            </div>

            <Reveal className="ins-method-after">
              <p>
                <strong>Beyond Fear™</strong> là sự cô đọng của tiến trình này thành một hành trình 7 ngày, giúp bạn nhận diện những khuôn mẫu đang ảnh hưởng đến cách mình lựa chọn và từng bước xây dựng khả năng tự dẫn dắt.
              </p>
            </Reveal>
          </div>

          {/* ===== BOTTOM: event photo + belief ===== */}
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
                <p className="ins-belief-copy strong">Đó là cách tôi đồng hành.</p>
              </Reveal>

              <p className="ins-closing">
                <Words text="“Nỗi sợ có thể vẫn xuất hiện." />
                <span className="l2">
                  <Words text="Nhưng bạn không cần để nó tự động quyết định thay mình.”" />
                </span>
              </p>

              <Reveal delay={0.1}>
                <div className="ins-signature">
                  <span className="ins-signature-name">Nga Alchemist</span>
                  <span className="ins-signature-tag">Tự dẫn dắt · Tự trao quyền · Tự tạo ra thực tại</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
