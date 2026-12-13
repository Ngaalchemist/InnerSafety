import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import ngaPortrait from "@assets/nga-portrait.jpg";
import ngaEvent from "@assets/nga-event.jpg";

/** Ảnh phần đầu (bên phải): dùng file gốc, không phóng to hay chỉnh sửa. */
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
      "https://fonts.googleapis.com/css2?family=Allura&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const STEPS = ["Nhận biết", "Thấu hiểu", "Trở về gốc rễ", "Lựa chọn lại", "Bước tới"];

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
    padding: 0 0 clamp(40px, 5vw, 64px); background: transparent;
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

  /* PHẦN ĐẦU: dựng theo đúng tỉ lệ ảnh mẫu */
  .hx-band { position: relative; z-index: 1; background: radial-gradient(ellipse 26% 70% at 18% 30%, rgba(150,88,30,.16), transparent 70%), #0d0804; }
  .hx { position: relative; width: min(100% - clamp(32px, 8vw, 150px), 1240px); margin-inline: auto; aspect-ratio: 1240 / 423; container-type: inline-size; color: #F3E6CF; }
  .hx p, .hx h1 { margin: 0; }
  .hx-photo { position: absolute; top: 0; bottom: 0; right: 0; width: 39.6%; -webkit-mask-image: linear-gradient(to right, transparent, #000 22%, #000 94%, transparent); mask-image: linear-gradient(to right, transparent, #000 22%, #000 94%, transparent); }
  .hx-photo img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
  .hx-logo { position: absolute; left: 0.000cqw; top: 5.136cqw; width: 11.984cqw; height: 11.984cqw; filter: drop-shadow(0 0 0.35cqw rgba(232,160,70,.55)); }
  .hx-vline { position: absolute; left: 14.124cqw; top: 6.706cqw; width: 0.072cqw; height: 10.129cqw; background: linear-gradient(transparent, rgba(232,184,100,.55), transparent); }
  .hx-eyebrow { position: absolute; left: 16.692cqw; top: 3.281cqw; width: 37.093cqw; height: 2.283cqw; display: flex; align-items: center; white-space: nowrap; font-size: 1.956cqw; letter-spacing: .02em; font-weight: 600; }
  .hx-name { position: absolute; left: 16.692cqw; top: 5.849cqw; width: 40.659cqw; height: 5.136cqw; display: flex; align-items: center; white-space: nowrap; font-size: 5.549cqw; font-weight: 600; line-height: 1; color: #F6DFB0; background: linear-gradient(100deg, #F3D59C 0%, #E6BC7A 30%, #FFF8E4 50%, #E6BC7A 70%, #F3D59C 100%); background-size: 250% 100%; animation: hx-shine 7s ease-in-out 2.4s infinite; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .hx-cred { position: absolute; left: 16.834cqw; top: 11.270cqw; width: 39.946cqw; height: 3.851cqw; font-size: 1.350cqw; line-height: 1.28; white-space: nowrap; }
  .hx-s1 { position: absolute; left: 18.974cqw; top: 16.407cqw; width: 15.122cqw; height: 4.993cqw; text-align: center; white-space: nowrap; }
  .hx-s2 { position: absolute; left: 37.520cqw; top: 16.407cqw; width: 15.122cqw; height: 6.563cqw; text-align: center; white-space: nowrap; }
  .hx-num { display: block; font-size: 2.853cqw; font-weight: 700; line-height: 1.1; color: #F8E3B8; }
  .hx-sub { display: block; font-size: 1.192cqw; line-height: 1.3; }
  .hx-mid { position: absolute; left: 36.379cqw; top: 16.692cqw; width: 0.072cqw; height: 4.851cqw; background: rgba(232,184,100,.65); }
  .hx-l1 { position: absolute; left: 16.121cqw; top: 16.835cqw; width: 1.712cqw; height: 4.708cqw; }
  .hx-l2 { position: absolute; left: 52.785cqw; top: 16.835cqw; width: 1.712cqw; height: 4.708cqw; }
  .hx .ins-laurel { width: 100%; height: 100%; display: block; }
  .hx .ins-laurel.flip { transform: scaleX(-1); }
  .hx-qbar { position: absolute; left: 6.063cqw; top: 24.467cqw; width: 0.143cqw; height: 6.706cqw; background: linear-gradient(transparent, #C99A4C, transparent); }
  .hx-qmark { position: absolute; left: 8.060cqw; top: 24.111cqw; width: 2.140cqw; height: 4.280cqw; font-size: 4.138cqw; line-height: 1; color: #E8B864; }
  .hx-quote { position: absolute; left: 10.699cqw; top: 24.111cqw; width: 45.652cqw; height: 7.419cqw; font-style: italic; font-size: 2.198cqw; line-height: 1.27; white-space: nowrap; }
  .ins-divider { position: relative; z-index: 2; display: flex; justify-content: center; align-items: center; height: 1px; background: linear-gradient(90deg, transparent 4%, rgba(240,190,100,.8), transparent 96%); }
  .ins-divider svg { position: absolute; width: 30px; height: 30px; border-radius: 50%; background: #0d0804; }
  .instructor-section .hx-eyebrow, .instructor-section .hx-name, .instructor-section .hx-num, .instructor-section .hx-num *,
  .instructor-section .hx-quote, .instructor-section .hx-qmark { font-family: 'Crimson Pro', 'Source Serif 4', Georgia, serif !important; font-variant-numeric: lining-nums; }
  .instructor-section .hx-cred, .instructor-section .hx-sub { font-family: 'Inter', 'Be Vietnam Pro', sans-serif !important; font-weight: 400 !important; }
  .instructor-section .hx-eyebrow, .instructor-section .hx-quote { font-weight: 400 !important; }
  .instructor-section .hx-name, .instructor-section .hx-num, .instructor-section .hx-num * { font-weight: 500 !important; }

  /* STORY — dense two-column editorial block */
  .ins-story {
    max-width: none;
    margin: 0;
    padding-top: 40px;
  }
  .ins-story-grid {
    display: block;
  }
  .ins-story-title {
    position: relative;
    margin: 0;
    padding-left: 22px;
    max-width: 900px;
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
    max-width: 900px;
    margin-top: 18px;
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
  .instructor-section .ins-story-title,
  .instructor-section .ins-story-title *,
  .instructor-section .ins-slant .small,
  .instructor-section .ins-slant .lead,
  .instructor-section .ins-title,
  .instructor-section .ins-chev-in,
  .instructor-section .ins-belief-lead,
  .instructor-section .ins-closing,
  .instructor-section .ins-closing * { font-family: 'Source Serif 4', Georgia, serif !important; }
  .instructor-section .ins-sign { font-family: 'Allura', cursive !important; }

  @keyframes hx-shine { 0% { background-position: 100% 0; } 55%, 100% { background-position: 0% 0; } }
  @keyframes ins-rise { 0% { opacity: 0; transform: translate3d(0,0,0); } 18% { opacity: .85; } 100% { opacity: 0; transform: translate3d(var(--dx), -240px, 0); } }
  @keyframes ins-breathe { 0%,100% { opacity: .85; } 50% { opacity: 1; } }
  @keyframes ins-glow { 0%,100% { text-shadow: 0 0 16px rgba(245,197,96,.2); } 50% { text-shadow: 0 0 36px rgba(245,197,96,.55); } }
  @keyframes ins-sheen { 0%,55% { transform: translateX(-120%); } 100% { transform: translateX(120%); } }

  @media (max-width: 960px) {
    .ins-shell { width: min(100% - 40px, 760px); }
    .ins-screen { min-height: 0; }
    .hx { width: 100%; aspect-ratio: auto; container-type: normal; display: flex; flex-direction: column; align-items: center; text-align: center; padding-bottom: 28px; }
    .hx > * { position: static; width: auto; height: auto; }
    .hx-photo { order: -1; position: relative; width: 100%; max-width: 560px; aspect-ratio: 1 / 1; -webkit-mask-image: linear-gradient(#000 80%, transparent); mask-image: linear-gradient(#000 80%, transparent); }
    .hx-photo img { object-position: center top; }
    .hx-logo, .hx-vline, .hx-mid, .hx-l1, .hx-l2, .hx-qbar, .hx-qmark { display: none; }
    .hx-eyebrow { justify-content: center; font-size: 15px; }
    .hx-name { justify-content: center; font-size: 10vw; margin-top: 4px; }
    .hx-cred { font-size: 13.5px; line-height: 1.6; white-space: normal; padding: 6px 20px 0; }
    .hx .hx-s1, .hx .hx-s2 { margin-top: 14px; }
    .hx-num { font-size: 30px; }
    .hx-sub { font-size: 13px; }
    .hx-quote { font-size: 16.5px; line-height: 1.55; white-space: normal; padding: 18px 22px 0; }
    .hx-quote br, .hx-cred br { display: none; }
    .hx-quote::before { content: "“"; }
    .ins-story-paras { padding-left: 0; border-left: 0; margin-top: 14px; }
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
    .instructor-section { padding: 0 0 44px; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-slant { padding: 16px 18px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .instructor-section *, .instructor-section *::before, .instructor-section *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
    .ins-particle { display: none; }
  }
`;

/** Hiện lần lượt: mờ → nét, trôi nhẹ lên. */
const rise = (delay: number) => ({
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.2, delay, ease: EASE } },
});
/** Tên: tan từ mờ sang rõ, chữ khép lại nhẹ. */
const nameReveal = {
  hidden: { opacity: 0, y: 16, filter: "blur(14px)", letterSpacing: "0.09em" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "0em", transition: { duration: 2, delay: 0.35, ease: EASE } },
};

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

/** Biểu tượng giả kim: nét mảnh ánh kim. `glow` thêm hai điểm sáng cho logo lớn. */
function Sigil({ className, glow = false }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={`g${id}`} x1="10" y1="0" x2="90" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE9BC" />
          <stop offset=".3" stopColor="#D9A352" />
          <stop offset=".55" stopColor="#FFDD9C" />
          <stop offset=".8" stopColor="#B9813A" />
          <stop offset="1" stopColor="#F6CD85" />
        </linearGradient>
        <radialGradient id={`f${id}`}>
          <stop offset="0" stopColor="#FFF3D2" />
          <stop offset=".25" stopColor="#FFC76B" stopOpacity=".75" />
          <stop offset="1" stopColor="#E8912F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke={`url(#g${id})`} strokeWidth={glow ? 0.95 : 2.2} strokeLinejoin="miter">
        <circle cx="50" cy="50" r="47" />
        <path d="M50 5.5 L88.5 74.5 H11.5 Z" />
        <rect x="32.5" y="40" width="35" height="34.5" strokeWidth={glow ? 0.7 : 1.8} />
        <circle cx="50" cy="57.3" r="16.6" strokeWidth={glow ? 0.6 : 1.6} />
      </g>
      {glow && (
        <g fill={`url(#f${id})`}>
          <ellipse cx="43" cy="3.6" rx="13" ry="3.4" transform="rotate(-9 43 3.6)" />
          <ellipse cx="52" cy="97" rx="17" ry="4" />
          <circle cx="52" cy="97" r="5" />
          <circle cx="26" cy="47" r="2.6" />
        </g>
      )}
    </svg>
  );
}

/** Nhành lá hai bên số liệu. */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={flip ? "ins-laurel flip" : "ins-laurel"} viewBox="0 0 24 64" aria-hidden="true">
      <path d="M19 3C6 16 4 44 20 61" fill="none" stroke="#C99A4C" strokeWidth="1.2" />
      {[[13, 10, -50], [9, 19, -70], [7, 29, -90], [8, 39, -108], [11, 48, -125], [16, 56, -140]].map(([x, y, r]) => (
        <ellipse key={y} cx={x - 2} cy={y} rx="2.3" ry="5.5" fill="#C99A4C" transform={`rotate(${r + 45} ${x - 2} ${y})`} />
      ))}
    </svg>
  );
}

export function InstructorSection() {
  useInstructorFonts();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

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

        {/* ===== PHẦN ĐẦU ===== */}
        <div className="hx-band">
          <motion.div className="hx" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
            <motion.div className="hx-photo" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.6, ease: EASE } } }}>
              <img src={HERO_IMAGE} alt="Nga Alchemist, người sáng lập Inner Safety Method" />
            </motion.div>
            <motion.div className="hx-logo" variants={rise(0)}><Sigil glow /></motion.div>
            <i className="hx-vline" />
            <motion.p className="hx-eyebrow" variants={rise(0.15)}>NGƯỜI ĐỒNG HÀNH CÙNG BẠN</motion.p>
            <motion.h1 className="hx-name" variants={nameReveal}>NGA ALCHEMIST</motion.h1>
            <motion.p className="hx-cred" variants={rise(1.0)}>Founder of Inner Safety Method™ | Certified Hypnotherapist{" "}<br />(CTAA Accredited)</motion.p>
            <div className="hx-l1"><Laurel /></div>
            <motion.p className="hx-s1" variants={rise(1.25)}>
              <span className="hx-num"><CountUp to={4} suffix="+ năm" /></span>
              <span className="hx-sub">thực hành &amp; đồng hành 1:1</span>
            </motion.p>
            <i className="hx-mid" />
            <motion.p className="hx-s2" variants={rise(1.4)}>
              <span className="hx-num"><CountUp to={500} suffix="+" /></span>
              <span className="hx-sub">khách hàng &amp; học viên<br />đã đồng hành</span>
            </motion.p>
            <div className="hx-l2"><Laurel flip /></div>
            <i className="hx-qbar" />
            <span className="hx-qmark" aria-hidden="true">“</span>
            <motion.p className="hx-quote" variants={rise(1.7)}>
              Tôi không tạo ra Beyond Fear để giúp bạn hết sợ.{" "}<br />
              Tôi tạo ra nó để nỗi sợ không còn tự động quyết định{" "}<br />
              thay bạn.”
            </motion.p>
          </motion.div>
        </div>
        <div className="ins-divider"><Sigil /></div>

        <div className="ins-shell">
          {/* ===== MỘT MÀN HÌNH: hero + câu chuyện ===== */}
          <div className="ins-screen">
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
