import { motion, MotionConfig, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight, Brain, CircleHelp, GitBranch, Heart, Hourglass, MessageCircle,
  PauseCircle, RotateCcw, Sparkles, Target, TrendingUp, UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import fearRootImage from "../../../../../attached_assets/re-so-hai-visual.png";
import safeRootImage from "../../../../../attached_assets/re-an-toan-visual.png";

const FONT_ID = "font-beyond-fear-transformation";
function useTransformationFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

type ComparisonRow = { Icon: LucideIcon; text: string };
const before: ComparisonRow[] = [
  { Icon: Hourglass, text: "Chần chừ trước những điều chưa chắc chắn" },
  { Icon: RotateCcw, text: "Dễ quay về lựa chọn quen thuộc" },
  { Icon: Brain, text: "Suy nghĩ rất lâu nhưng khó quyết định" },
  { Icon: UsersRound, text: "Dễ ưu tiên mong muốn của người khác" },
  { Icon: MessageCircle, text: "Khó nói rõ điều mình thật sự muốn" },
  { Icon: CircleHelp, text: "Thường nghi ngờ lựa chọn của mình" },
];
const after: ComparisonRow[] = [
  { Icon: PauseCircle, text: "Có thêm không gian để nhìn lại trước khi quyết định" },
  { Icon: GitBranch, text: "Có thể thử một lựa chọn khác thay vì tự động quay về điều cũ" },
  { Icon: Target, text: "Phân biệt rõ hơn điều mình sợ và điều mình thật sự muốn" },
  { Icon: Heart, text: "Dễ nhận ra khi mình đang làm hài lòng người khác" },
  { Icon: MessageCircle, text: "Thực hành nói rõ nhu cầu và giới hạn của mình" },
  { Icon: TrendingUp, text: "Chuyển nhận thức thành những bước hành động cụ thể hơn" },
];

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.16 } } };
const rowVariants = {
  hidden: { opacity: 0, x: -14, y: 7 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const panelVariants = {
  hidden: { opacity: 0, x: -42, rotateY: 4 },
  visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const css = `
  .trans-section {
    position: relative; width: 100%; padding: clamp(56px, 7vw, 108px) 0;
    overflow: hidden; isolation: isolate; color: #F7F0E8;
    background: transparent; font-family: 'Be Vietnam Pro', sans-serif;
  }
  .trans-section, .trans-section * { box-sizing: border-box; }
  .trans-section .trans-serif { font-family: 'Source Serif 4', Georgia, serif !important; }
  .trans-shell {
    width: min(100% - clamp(36px, 10vw, 176px), 1460px);
    margin-inline: auto; position: relative; z-index: 1;
  }
  .trans-atmosphere {
    position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none;
    background:
      radial-gradient(ellipse 34% 55% at 50% 48%, rgba(207,126,61,.2), transparent 72%),
      radial-gradient(ellipse 34% 45% at 5% 25%, rgba(91,43,112,.24), transparent 75%),
      radial-gradient(ellipse 34% 46% at 98% 25%, rgba(128,77,44,.22), transparent 76%);
  }
  .trans-light {
    position: absolute; width: 42vw; height: 32vw; border-radius: 50%;
    filter: blur(62px); opacity: .42; pointer-events: none;
    animation: trans-light-breathe 8s ease-in-out infinite alternate;
  }
  .trans-light-left { left: -19%; top: 8%; background: rgba(112,55,139,.35); }
  .trans-light-right { right: -22%; top: 4%; background: rgba(245,163,72,.3); animation-delay: -4s; }
  .trans-header { text-align: center; margin: 0 auto clamp(26px, 3.2vw, 48px); }
  .trans-heading {
    margin: 0; color: #F6E7D2; font-size: clamp(27px, 3.2vw, 54px);
    line-height: 1.12; letter-spacing: .035em; font-weight: 800; text-transform: uppercase;
    text-wrap: balance; text-shadow: 0 2px 24px rgba(240,174,94,.12);
  }
  .trans-heading::after {
    content: ""; display: block; width: min(55%, 580px); height: 1px; margin: 22px auto 0;
    background: linear-gradient(90deg, transparent, rgba(246,197,96,.9), transparent);
    box-shadow: 0 0 14px rgba(245,197,96,.35);
  }
  .trans-heading-star { display: block; margin: -9px auto 0; color: #F5C560; font-size: 18px; line-height: 1; }
  .trans-stage {
    position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(150px,.55fr) minmax(0,1fr);
    align-items: center; gap: clamp(14px, 2vw, 30px); min-height: 590px;
    padding: clamp(24px, 3vw, 44px); border-radius: 34px; overflow: hidden;
    background:
      radial-gradient(ellipse 38% 68% at 50% 48%, rgba(246,161,70,.22), transparent 75%),
      linear-gradient(110deg, rgba(22,13,31,.72), rgba(27,15,29,.48) 48%, rgba(29,17,27,.74));
    box-shadow: inset 0 1px 0 rgba(255,231,194,.13), 0 24px 80px rgba(0,0,0,.22);
  }
  .trans-stage::before {
    content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none;
    border: 1px solid rgba(242,190,108,.18); border-radius: inherit;
    background: linear-gradient(130deg, rgba(174,108,173,.08), transparent 38%, transparent 65%, rgba(246,179,92,.08));
  }
  .trans-art { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .trans-art-img {
    position: absolute; top: 0; width: 34%; height: 100%; object-fit: cover; opacity: .16;
    mix-blend-mode: screen; filter: saturate(.72) contrast(1.08);
  }
  .trans-art-left { left: 0; object-position: 36% center; mask-image: linear-gradient(90deg, #000, transparent 94%); }
  .trans-art-right { right: 0; object-position: 64% center; mask-image: linear-gradient(270deg, #000, transparent 94%); }
  .trans-path {
    position: absolute; width: 40%; height: 87%; left: 30%; top: 7%;
    overflow: visible; opacity: .88; filter: drop-shadow(0 0 8px rgba(255,190,95,.55));
  }
  .trans-path-track { fill: none; stroke: rgba(245,197,96,.28); stroke-width: 1.2; stroke-dasharray: 2 2; }
  .trans-path-light {
    fill: none; stroke: url(#transPathGold); stroke-width: 1.8; stroke-linecap: round;
    stroke-dasharray: 0.08 1; animation: trans-path-flow 5s linear infinite;
  }
  .trans-panel {
    position: relative; z-index: 2; padding: clamp(22px, 2vw, 32px);
    border-radius: 28px; min-height: 500px; backdrop-filter: blur(15px);
    background: linear-gradient(145deg, rgba(22,14,32,.9), rgba(25,17,30,.78));
    border: 1px solid rgba(226,166,204,.75);
    box-shadow: inset 0 1px 0 rgba(255,234,250,.2), 0 0 28px rgba(168,90,165,.18);
    transition: transform .4s ease, box-shadow .4s ease, border-color .4s ease;
  }
  .trans-panel-right {
    border-color: rgba(255,195,98,.78);
    box-shadow: inset 0 1px 0 rgba(255,238,194,.2), 0 0 32px rgba(255,171,70,.19);
  }
  .trans-panel:hover { transform: translateY(-5px); border-color: #FFE1A0; box-shadow: 0 14px 45px rgba(230,157,78,.2), inset 0 1px 0 rgba(255,242,204,.24); }
  .trans-panel-title {
    margin: 0 0 22px; text-align: center; color: #F5EDE2; font-size: clamp(20px, 1.85vw, 29px);
    line-height: 1.24; font-weight: 700; text-wrap: balance;
  }
  .trans-panel-title em { color: #EAC46D; font-style: normal; }
  .trans-panel-right .trans-panel-title em { color: #F5C560; }
  .trans-list { display: grid; gap: clamp(13px, 1.35vw, 21px); list-style: none; margin: 0; padding: 0; }
  .trans-row {
    display: grid; grid-template-columns: 38px minmax(0,1fr); gap: 13px; align-items: center;
    color: rgba(255,255,255,.93); font-size: clamp(13px, 1.02vw, 16px); line-height: 1.38;
    padding: 2px 0; border-radius: 12px;
  }
  .trans-row-icon { width: 34px; height: 34px; color: #EEC664; stroke-width: 1.65; filter: drop-shadow(0 0 6px rgba(245,197,96,.3)); }
  .trans-panel-right .trans-row-icon { color: #FFD36D; }
  .trans-row:hover span { color: #FFE3A0; }
  .trans-center { position: relative; z-index: 1; min-height: 400px; display: grid; place-items: center; perspective: 800px; }
  .trans-orbit {
    position: absolute; width: 88%; aspect-ratio: 1; border: 1px solid rgba(255,206,118,.23);
    border-radius: 50%; box-shadow: 0 0 32px rgba(246,171,73,.09), inset 0 0 28px rgba(248,172,74,.07);
    animation: trans-orbit 18s linear infinite;
  }
  .trans-orbit::before, .trans-orbit::after {
    content: ""; position: absolute; width: 7px; height: 7px; border-radius: 50%;
    background: #FFE6A2; box-shadow: 0 0 14px 4px rgba(255,192,85,.62);
  }
  .trans-orbit::before { top: 13%; left: 20%; }
  .trans-orbit::after { right: 8%; bottom: 23%; width: 5px; height: 5px; }
  .trans-beacon {
    position: relative; z-index: 2; display: grid; place-items: center; width: 112px; height: 112px;
    border: 1px solid rgba(255,218,139,.8); border-radius: 50%;
    background: radial-gradient(circle, rgba(255,207,107,.28), rgba(43,27,35,.86) 70%);
    box-shadow: 0 0 36px rgba(255,181,79,.42), inset 0 0 24px rgba(255,218,135,.2); color: #FFE4A1;
  }
  .trans-beacon::after {
    content: ""; position: absolute; inset: -13px; border: 1px solid rgba(255,203,107,.38);
    border-radius: inherit; animation: trans-pulse 2.4s ease-out infinite;
  }
  .trans-beacon-icon { width: 54px; height: 54px; filter: drop-shadow(0 0 9px rgba(255,204,100,.7)); }
  .trans-choice-label {
    position: absolute; left: 50%; top: calc(50% + 86px); transform: translateX(-50%);
    width: 180px; color: #F6E6C5; font-size: 12px; letter-spacing: .18em; font-weight: 700;
    text-align: center; text-transform: uppercase; text-shadow: 0 0 14px rgba(255,187,78,.4);
  }
  .trans-arrow {
    position: absolute; left: 50%; top: 17%; width: 42px; height: 42px; display: grid; place-items: center;
    color: #FFE1A0; border-radius: 50%; background: rgba(18,12,23,.7);
    border: 1px solid rgba(248,198,98,.55); box-shadow: 0 0 18px rgba(245,197,96,.24);
    animation: trans-arrow-drift 2.8s ease-in-out infinite;
  }
  .trans-bottom { margin: clamp(26px, 3.2vw, 48px) auto 0; text-align: center; max-width: 1100px; }
  .trans-bottom-rule { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 15px; color: #F5C560; text-shadow: 0 0 12px rgba(245,197,96,.8); }
  .trans-bottom-rule::before, .trans-bottom-rule::after {
    content: ""; display: block; width: min(8vw, 80px); height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.72));
  }
  .trans-bottom-rule::after { transform: scaleX(-1); }
  .trans-bottom p { margin: 0; color: #F6E8D5; font-size: clamp(20px, 1.9vw, 31px); line-height: 1.35; font-style: italic; text-wrap: balance; }
  .trans-bottom strong { display: block; margin-top: 3px; color: #F5C560; font-weight: 600; }
  .trans-bottom-glow { width: min(60%, 560px); height: 2px; margin: 20px auto 0; background: linear-gradient(90deg, transparent, #F3B84F, transparent); box-shadow: 0 0 18px rgba(245,197,96,.55); animation: trans-glow 3s ease-in-out infinite alternate; }

  @keyframes trans-light-breathe { from { transform: scale(.88) translateY(1%); opacity: .25; } to { transform: scale(1.08) translateY(-2%); opacity: .55; } }
  @keyframes trans-path-flow { to { stroke-dashoffset: -1; } }
  @keyframes trans-orbit { to { transform: rotate(360deg); } }
  @keyframes trans-pulse { 0% { transform: scale(.88); opacity: .8; } 100% { transform: scale(1.34); opacity: 0; } }
  @keyframes trans-arrow-drift { 0%,100% { transform: translate(-50%,0); } 50% { transform: translate(-50%,-7px); } }
  @keyframes trans-glow { from { opacity: .45; transform: scaleX(.78); } to { opacity: 1; transform: scaleX(1); } }

  @media (max-width: 980px) {
    .trans-shell { width: min(100% - 40px, 760px); }
    .trans-stage { grid-template-columns: 1fr; gap: 18px; padding: 22px; }
    .trans-panel { min-height: 0; padding: 24px; }
    .trans-panel-title { font-size: 25px; }
    .trans-row { font-size: 15px; grid-template-columns: 40px 1fr; }
    .trans-center { min-height: 172px; }
    .trans-orbit { width: 138px; }
    .trans-beacon { width: 82px; height: 82px; }
    .trans-beacon-icon { width: 40px; height: 40px; }
    .trans-beacon::after { inset: -8px; }
    .trans-choice-label { top: calc(50% + 55px); font-size: 10px; }
    .trans-arrow { top: 0; }
    .trans-path { width: 65%; height: 80%; left: 18%; top: 12%; }
  }
  @media (max-width: 560px) {
    .trans-section { padding: 48px 0; }
    .trans-shell { width: calc(100% - 28px); }
    .trans-heading { font-size: clamp(25px, 7vw, 34px); }
    .trans-heading::after { margin-top: 16px; }
    .trans-stage { padding: 14px; border-radius: 24px; gap: 14px; }
    .trans-panel { padding: 20px 17px; border-radius: 21px; }
    .trans-panel-title { font-size: 22px; margin-bottom: 18px; }
    .trans-list { gap: 14px; }
    .trans-row { grid-template-columns: 32px 1fr; gap: 10px; font-size: 14px; }
    .trans-row-icon { width: 29px; height: 29px; }
    .trans-center { min-height: 150px; }
    .trans-bottom { margin-top: 24px; }
    .trans-bottom p { font-size: 20px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .trans-section *, .trans-section *::before, .trans-section *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
  }
`;

export function TransformationSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} className="trans-section">
        <style>{css}</style>
        <div className="trans-atmosphere" aria-hidden="true">
          <span className="trans-light trans-light-left" />
          <span className="trans-light trans-light-right" />
        </div>
        <div className="trans-shell">
          <motion.header className="trans-header" initial={{ opacity: 0, y: 26 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className="trans-heading">Hai cách chúng ta có thể lựa chọn</h2>
            <span className="trans-heading-star" aria-hidden="true">◆</span>
          </motion.header>

          <div className="trans-stage">
            <div className="trans-art" aria-hidden="true">
              <img className="trans-art-img trans-art-left" src={fearRootImage} alt="" />
              <img className="trans-art-img trans-art-right" src={safeRootImage} alt="" />
              <svg className="trans-path" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="transPathGold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#D594A9" stopOpacity=".2" />
                    <stop offset="52%" stopColor="#F4BD62" stopOpacity=".9" />
                    <stop offset="100%" stopColor="#FFE7A4" stopOpacity=".3" />
                  </linearGradient>
                </defs>
                <path className="trans-path-track" d="M0 50 C18 50 25 54 38 53 C52 52 52 42 63 42 C76 42 79 50 100 50" />
                <motion.path className="trans-path-light" d="M0 50 C18 50 25 54 38 53 C52 52 52 42 63 42 C76 42 79 50 100 50" initial={{ pathLength: 0 }} animate={isInView ? { pathLength: [0, 1] } : { pathLength: 0 }} transition={{ duration: 2.4, delay: .6, ease: "easeInOut" }} />
              </svg>
            </div>

            <Panel side="left" title={<>Khi <em>vòng lặp cũ</em><br />đang cầm lái</>} rows={before} isInView={isInView} />
            <motion.div className="trans-center" initial={{ opacity: 0, scale: .78, rotateX: 10 }} animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}} transition={{ duration: 1.15, delay: .35, ease: [0.22, 1, 0.36, 1] }} aria-label="Khoảnh khắc dừng lại để chọn hướng đi">
              <span className="trans-orbit" aria-hidden="true" />
              <motion.div className="trans-arrow" animate={{ y: [0, -7, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true"><ArrowRight size={23} /></motion.div>
              <motion.div className="trans-beacon" animate={{ scale: [1, 1.035, 1] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}><Sparkles className="trans-beacon-icon" strokeWidth={1.25} aria-hidden="true" /></motion.div>
              <span className="trans-choice-label">Khoảng dừng<br />để lựa chọn</span>
            </motion.div>
            <Panel side="right" title={<>Khi bạn tạo được<br /><em>khoảng dừng</em></>} rows={after} isInView={isInView} />
          </div>

          <motion.div className="trans-bottom" initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .8, delay: .9, ease: [0.22, 1, 0.36, 1] }}>
            <div className="trans-bottom-rule" aria-hidden="true">◆</div>
            <p className="trans-serif">Beyond Fear không hứa rằng nỗi sợ biến mất.<strong>Bạn đang học cách để nó không còn tự động quyết định thay mình.</strong></p>
            <div className="trans-bottom-glow" aria-hidden="true" />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Panel({ side, title, rows, isInView }: {
  side: "left" | "right";
  title: ReactNode;
  rows: ComparisonRow[];
  isInView: boolean;
}) {
  const right = side === "right";
  return (
    <motion.article
      className={"trans-panel " + (right ? "trans-panel-right" : "trans-panel-left")}
      variants={right ? { ...panelVariants, hidden: { ...panelVariants.hidden, x: 42 } } : panelVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <h3 className="trans-panel-title">{title}</h3>
      <motion.ul className="trans-list" variants={listVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
        {rows.map(({ Icon, text }) => (
          <motion.li className="trans-row" key={text} variants={rowVariants}>
            <Icon className="trans-row-icon" aria-hidden="true" />
            <span>{text}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.article>
  );
}

