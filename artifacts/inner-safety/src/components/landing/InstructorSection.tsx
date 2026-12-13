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

/** Hình trang trí đầu tượng (cắt từ ảnh mẫu). */
const PHARAOH = "data:image/webp;base64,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";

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

const STEPS = [
  ["Nhận biết", "Nhìn thấy phản ứng cũ."],
  ["Thấu hiểu", "Hiểu điều phản ứng đó đang cố bảo vệ."],
  ["Trở về gốc rễ", "Nhìn vào niềm tin và nhu cầu nằm phía dưới."],
  ["Lựa chọn lại", "Tạo một cách đáp lại mới."],
  ["Bước tới", "Biến lựa chọn mới thành hành động."],
];

const css = `
  .instructor-section { position: relative; overflow: hidden; isolation: isolate; color: #F1E6D4; padding-bottom: 64px; background: linear-gradient(to bottom, #0d0804 calc(100% - 160px), rgba(13,8,4,0)); }
  .instructor-section *, .instructor-section *::before, .instructor-section *::after { box-sizing: border-box; }
  .instructor-section p, .instructor-section h2, .instructor-section h3, .instructor-section h4 { margin: 0; }
  .instructor-section, .instructor-section p, .instructor-section li, .instructor-section strong { font-family: 'Inter', 'Be Vietnam Pro', sans-serif !important; }
  .instructor-section .serif, .instructor-section .serif * { font-family: 'Crimson Pro', Georgia, serif !important; font-variant-numeric: lining-nums; }
  .ins-wrap { width: min(100% - 48px, 1040px); margin-inline: auto; position: relative; z-index: 1; }
  .ins-block { position: relative; padding: 44px 0; text-align: center; }
  .ins-h { max-width: 880px; margin-inline: auto !important; color: #F6E7C8; font-weight: 500; font-size: clamp(24px, 2.6vw, 38px); line-height: 1.3; text-wrap: balance; }
  .ins-h em { color: #F0C977; font-style: italic; }
  .ins-body { max-width: 780px; margin: 20px auto 0 !important; font-size: 15.5px; line-height: 1.85; color: rgba(241,230,212,.9); text-wrap: balance; }
  .ins-body strong { color: #F0C977; font-weight: 600; }
  .ins-kicker { color: #E8B864; font-size: 12px; font-weight: 600; letter-spacing: .24em; line-height: 1.8; text-transform: uppercase; }

  .ins-feel { position: relative; }
  .ins-pharaoh { position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: clamp(120px, 12vw, 200px); pointer-events: none; opacity: .8;
    -webkit-mask-image: radial-gradient(closest-side, #000 55%, transparent); mask-image: radial-gradient(closest-side, #000 55%, transparent); }
  .ins-cols { display: grid; grid-template-columns: 1fr 1fr; max-width: 880px; margin: 26px auto 0; text-align: left; }
  .ins-cols p { padding: 0 32px; font-size: 15px; line-height: 1.8; color: rgba(241,230,212,.9); }
  .ins-cols p + p { border-left: 1px solid rgba(232,184,100,.35); }
  .instructor-section .ins-ask { max-width: 820px; margin: 16px auto 0; padding: 20px 40px; border: 1px solid rgba(232,184,100,.6); border-radius: 60px; background: rgba(232,184,100,.05); color: #F0C977; font-style: italic; font-size: clamp(19px, 1.9vw, 26px); line-height: 1.45; text-wrap: balance; }

  .instructor-section .ins-inner { margin-top: 44px; color: #EFC67C; font-weight: 500; font-size: clamp(26px, 4vw, 50px); letter-spacing: .24em; padding-left: .24em; line-height: 1.25; text-transform: uppercase; }
  .instructor-section .ins-sub { margin-top: 8px; font-size: 20px; font-style: italic; color: #F4E2C0; }
  .ins-steps { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; margin: 0; padding: 0; list-style: none; text-align: center; }
  .ins-steps li { position: relative; margin-top: 22px; padding: 36px 12px 20px; border: 1px solid rgba(232,184,100,.4); border-radius: 12px; background: rgba(28,17,7,.82); }
  .ins-num { position: absolute; top: -23px; left: calc(50% - 23px); width: 46px; height: 46px; display: grid; place-items: center; border-radius: 50%; border: 1px solid #E8B864; background: #171006; color: #F4DCAE; font-size: 24px; }
  .ins-steps li:not(:last-child)::after { content: "▸"; position: absolute; top: -12px; right: -15px; color: #E8B864; font-size: 17px; }
  .ins-steps h4 { margin-bottom: 8px; color: #F4DCAE; font-weight: 500; font-size: 18px; text-transform: uppercase; }
  .ins-steps p { font-size: 13.5px; line-height: 1.6; text-wrap: balance; }

  .ins-bottom { display: grid; grid-template-columns: 1fr 1.1fr; gap: 52px; align-items: center; padding-top: 52px; }
  .ins-talk { margin: 0; overflow: hidden; aspect-ratio: 16 / 11; border: 1px solid rgba(232,184,100,.7); border-radius: 14px; box-shadow: 0 0 36px rgba(232,160,70,.18); }
  .ins-talk img { display: block; width: 100%; height: 100%; object-fit: cover; filter: sepia(.35) saturate(1.1) brightness(.92); }
  .instructor-section .ins-caption { margin-top: 14px; text-align: center; font-style: italic; font-size: 16px; line-height: 1.5; color: rgba(241,230,212,.72); }
  .ins-belief { border-left: 1px solid rgba(232,184,100,.55); padding-left: 32px; }
  .instructor-section .ins-lead { margin-top: 14px; color: #F6E7C8; font-style: italic; font-size: clamp(22px, 2.4vw, 33px); line-height: 1.4; text-wrap: balance; }
  .instructor-section .ins-end { margin-top: 8px; color: #EFC67C; font-style: italic; font-weight: 500; font-size: clamp(21px, 2.3vw, 32px); line-height: 1.5; }
  .ins-end span { display: block; text-wrap: balance; }
  .instructor-section .ins-sign { margin: 24px 0 8px; color: #F2CB7E; font: 400 clamp(40px, 4vw, 56px)/1.2 'Allura', cursive !important; }
  .ins-rule { position: relative; z-index: 1; display: flex; justify-content: center; align-items: center; height: 1px; background: linear-gradient(90deg, transparent 8%, rgba(240,190,100,.75), transparent 92%); }
  .ins-rule svg { position: absolute; width: 30px; height: 30px; border-radius: 50%; background: #0d0804; }
  .ins-dune { position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); width: 100vw; height: 150px; z-index: -1; opacity: .5; pointer-events: none; }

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
  .instructor-section .hx .hx-eyebrow, .instructor-section .hx .hx-name, .instructor-section .hx .hx-num, .instructor-section .hx .hx-num *,
  .instructor-section .hx .hx-quote, .instructor-section .hx .hx-qmark { font-family: 'Crimson Pro', 'Source Serif 4', Georgia, serif !important; font-variant-numeric: lining-nums; }
  .instructor-section .hx .hx-cred, .instructor-section .hx .hx-sub { font-family: 'Inter', 'Be Vietnam Pro', sans-serif !important; font-weight: 400 !important; }
  .instructor-section .hx .hx-eyebrow, .instructor-section .hx .hx-quote { font-weight: 400 !important; }
  .instructor-section .hx .hx-name, .instructor-section .hx .hx-num, .instructor-section .hx .hx-num * { font-weight: 500 !important; }

  @keyframes hx-shine { 0% { background-position: 100% 0; } 55%, 100% { background-position: 0% 0; } }

  @media (max-width: 960px) {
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
    .ins-cols, .ins-bottom { grid-template-columns: 1fr; gap: 18px; }
    .ins-cols { text-align: center; }
    .ins-cols p { padding: 0; }
    .ins-cols p + p { border: 0; }
    .ins-steps { grid-template-columns: 1fr; gap: 10px; max-width: 420px; margin-inline: auto; }
    .ins-steps li:not(:last-child)::after { display: none; }
    .ins-pharaoh { display: none; }
    .instructor-section .ins-ask { padding: 18px 22px; border-radius: 24px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .instructor-section * { animation: none !important; }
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

function Dune() {
  return (
    <svg className="ins-dune" style={{ bottom: 0 }} viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ins-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a551c" stopOpacity=".7" />
          <stop offset="1" stopColor="#0d0804" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path fill="url(#ins-sand)" d="M0 70 C120 20 190 60 300 95 C420 135 520 130 640 138 C800 140 900 80 1010 45 C1080 25 1140 55 1200 40 V140 H0 Z" />
    </svg>
  );
}

function Rule({ mark = false }: { mark?: boolean }) {
  return <div className="ins-rule">{mark && <Sigil />}</div>;
}

export function InstructorSection() {
  useInstructorFonts();

  return (
    <MotionConfig reducedMotion="user">
      <section id="instructor" className="instructor-section">
        <style>{css}</style>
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
        <Rule mark />

        <div className="ins-feel">
          <img className="ins-pharaoh" src={PHARAOH} alt="" />
          <div className="ins-wrap">
            <Reveal className="ins-block">
              <h3 className="ins-h serif">Tôi cũng từng biết rất rõ mình muốn gì - nhưng vẫn trì hoãn, tự nghi ngờ và quay về những lựa chọn cũ.</h3>
              <div className="ins-cols">
                <p>
                  Sau những đổ vỡ trong gia đình, phá sản, nợ nần và những lần phải bắt đầu lại, tôi bắt đầu một hành trình rất sâu để hiểu và chữa lành chính mình .
                  <br /><br />
                  Tôi học, thực hành, trải nghiệm nhiều phương pháp khác nhau - rồi dần bước vào công việc đồng hành cùng người khác trên hành trình chữa lành của họ.
                </p>
                <p>Nhưng ngay cả khi đã hiểu rất nhiều về bản thân và đã giúp nhiều người đi qua những thay đổi sâu sắc, tôi vẫn nhận ra có những lúc chính mình vẫn quay lại những cách sống và lựa chọn mà tôi biết đã không còn phù hợp.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Rule />

        <div className="ins-wrap">
          <Reveal className="ins-block">
            <p className="ins-kicker">Tôi dần nhận ra</p>
            <p className="ins-ask serif">Khoảng cách giữa điều mình hiểu và cuộc sống mình thực sự sống thường nằm ở những khuôn mẫu mình vẫn đang lặp lại.</p>
            <p className="ins-body">Có một thời điểm, học thêm không còn là câu trả lời.<br />Điều cần làm là nhìn rõ điều gì vẫn đang kéo mình về lối cũ.<br /><strong>Beyond Fear bắt đầu từ chính nơi đó.</strong></p>
          </Reveal>
        </div>

        <Rule mark />

        <div className="ins-wrap">
          <Reveal className="ins-block">
            <Dune />
            <h2 className="ins-h serif">Vì sao tôi tạo ra <em>Beyond Fear™</em></h2>
            <p className="ins-body">Từ hành trình của chính mình và hơn 4 năm đồng hành cùng khách hàng, tôi phát triển <strong>Inner Safety Method™</strong> - tiến trình 5 bước giúp chuyển điều chúng ta hiểu về bản thân thành cách chúng ta thực sự sống.</p>
            <h3 className="ins-inner serif">Inner Safety Method™</h3>
            <p className="ins-sub serif">Từ phản ứng tự động đến lựa chọn có ý thức.</p>
          </Reveal>
          <ol className="ins-steps">
            {STEPS.map(([title, text], i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
              >
                <span className="ins-num serif">{i + 1}</span>
                <h4 className="serif">{title}</h4>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
          <Reveal className="ins-block">
            <p className="ins-body"><strong>Beyond Fear™</strong> là sự cô đọng của tiến trình này thành một hành trình 7 ngày để bạn có thể tự quan sát, tự hiểu mình và từng bước lấy lại quyền tự chủ trong cuộc sống.</p>
          </Reveal>
        </div>

        <Rule mark />

        <div className="ins-wrap">
          <div className="ins-bottom">
            <Reveal>
              <figure className="ins-talk">
                <img src={ngaEvent} alt="Nga Alchemist chia sẻ trực tiếp với học viên tại một buổi talk" loading="lazy" />
              </figure>
              <p className="ins-caption serif">Nga Alchemist chia sẻ tại một sự kiện</p>
            </Reveal>
            <Reveal className="ins-belief">
              <p className="ins-kicker">Bởi tôi tin rằng:</p>
              <p className="ins-lead serif">Sự thay đổi thực sự bắt đầu khi những điều bạn hiểu về bản thân trở thành những điều bạn thực sự sống mỗi ngày.</p>
            </Reveal>
          </div>
          <Reveal className="ins-block">
            <Dune />
            <p className="ins-end serif">
              <span>Bạn không cần trở thành một phiên bản không còn sợ.</span>
              <span>Bạn chỉ cần trở thành người vẫn có thể hành động khi nỗi sợ xuất hiện.</span>
            </p>
            <p className="ins-sign">Nga Alchemist</p>
            <p className="ins-kicker">Tự dẫn dắt · Tự trao quyền · Tự tạo ra thực tại</p>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
