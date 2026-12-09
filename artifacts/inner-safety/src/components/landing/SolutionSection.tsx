import { useEffect } from "react";
import { Eye, Heart, LogIn, Split, Sprout } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

// Cùng hệ font và màu với Hero / Big Idea: Be Vietnam Pro + Source Serif 4, vàng #F5C560, nền #0D0916.
const FONT_ID = "font-beyond-fear-solution";
function useSolutionFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const BORDER = "rgba(245,197,96,0.58)";

// Chuyển động: chậm, nhẹ, chỉ opacity/transform; tự tắt khi người dùng bật "giảm chuyển động".
const EASE = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, margin: "0px 0px -12% 0px" };
const rv = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 0.9, delay, ease: EASE },
});

// 5 thẻ sáng lên lần lượt từ 01 đến 05; chấm nối sáng ngay sau thẻ của nó.
const listV = { hidden: {}, show: { transition: { staggerChildren: 0.4, delayChildren: 0.1 } } };
const cardV = {
  hidden: { opacity: 0.18, y: 16, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    // Sáng bừng rồi giữ lại một vầng sáng nhẹ (không tắt hẳn)
    boxShadow: ["0 0 0px rgba(245,197,96,0)", "0 0 40px rgba(245,197,96,0.5)", "0 0 20px rgba(245,197,96,0.22)"],
    transition: { duration: 1, ease: EASE, boxShadow: { duration: 1.5, times: [0, 0.4, 1] } },
  },
};
// Chùm sáng dưới mỗi thẻ: dâng lên từ bệ ngay sau khi thẻ hiện
const beamV = {
  hidden: { opacity: 0, scaleY: 0.35 },
  show: { opacity: 1, scaleY: 1, transition: { duration: 1.3, delay: 0.3, ease: EASE } },
};
const linkV = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, delay: 0.55 } } };

// Copy theo bản thiết kế bạn gửi.
const steps = [
  { n: "01", title: "NHẬN BIẾT", desc: "Nhìn thấy phản ứng cũ.", icon: Eye },
  { n: "02", title: "THẤU HIỂU", desc: "Hiểu điều đang bảo vệ bạn.", icon: Heart },
  { n: "03", title: "TRỞ VỀ GỐC RỄ", desc: "Chạm vào niềm tin cũ.", icon: Sprout },
  { n: "04", title: "LỰA CHỌN LẠI", desc: "Tạo một cách đáp lại mới.", icon: Split },
  { n: "05", title: "BƯỚC TỚI", desc: "Biến lựa chọn thành hành động.", icon: LogIn },
];

// Hạt sáng lấp lánh trong nền: left, top (%), cỡ (px), độ trễ (s)
const sparkles: [number, number, number, number][] = [
  [8, 14, 3, 0], [15, 38, 2, 1.2], [22, 9, 2, 2.1], [30, 26, 3, 0.6], [41, 6, 2, 1.7], [58, 11, 2, 2.6],
  [67, 28, 3, 0.9], [76, 8, 2, 1.4], [84, 36, 3, 2.3], [91, 15, 2, 0.3], [95, 44, 2, 1.9], [4, 52, 2, 2.8],
  [12, 70, 3, 1.1], [88, 64, 3, 0.4], [96, 74, 2, 2.2], [6, 84, 2, 1.6], [50, 3, 2, 0.8], [36, 46, 2, 2.9],
];

// !important ở font-family/weight (và gắn cả vào span) để CSS chung của web không ghi đè.
const css = `
  .sol-root {
    position: relative;
    background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .sol-root .sol-sans, .sol-root .sol-sans span { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .sol-root .sol-serif, .sol-root .sol-serif span { font-family: 'Source Serif 4', Georgia, serif !important; }

  .sol-cream, .sol-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.14em 0.14em 0.02em; margin-right: -0.12em;
  }
  .sol-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .sol-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  .sol-root .sol-h2 { filter: drop-shadow(0 0 16px rgba(245,197,96,.28)); }
  .sol-root .sol-tag { text-shadow: 0 0 18px rgba(245,197,96,.3); }

  /* Quầng tím sáng ở giữa như dưới ánh đèn sân khấu */
  .sol-root .sol-dome {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(52% 46% at 50% 34%, rgba(118,60,170,.5), rgba(70,32,110,.26) 52%, transparent 78%),
      radial-gradient(40% 24% at 50% 96%, rgba(255,190,100,.16), transparent 75%);
  }
  .sol-root .sol-waves { position: absolute; bottom: 0; width: 34%; height: 46%; opacity: .7; }
  .sol-root .sol-waves-l { left: 0; }
  .sol-root .sol-waves-r { right: 0; transform: scaleX(-1); }
  .sol-root .sol-sparkle {
    position: absolute; border-radius: 9999px; background: #FFE6A8;
    box-shadow: 0 0 8px 2px rgba(255,214,130,.75); opacity: .15;
    animation: sol-twinkle 3.6s ease-in-out infinite;
  }
  @keyframes sol-twinkle { 0%, 100% { opacity: .12; transform: scale(.7); } 50% { opacity: .95; transform: scale(1.25); } }

  /* Vòm ánh sáng phía sau nội dung. */
  .sol-root .sol-ambience {
    position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: -1;
  }
  .sol-root .sol-arch {
    position: absolute; left: 50%; border: 1px solid rgba(245,197,96,.32);
    border-radius: 50%; transform: translateX(-50%);
    box-shadow: 0 0 24px rgba(245,197,96,.07), inset 0 0 32px rgba(170,87,189,.08);
  }
  .sol-root .sol-arch-outer { width: min(94vw, 1500px); height: min(94vw, 1500px); top: -59%; border-color: rgba(245,197,96,.3); box-shadow: 0 0 40px rgba(245,197,96,.1); -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent 92%); mask-image: linear-gradient(180deg, #000 55%, transparent 92%); }
  .sol-root .sol-arch-inner { width: min(78vw, 1240px); height: min(78vw, 1240px); top: -49%; border-color: rgba(205,140,235,.2); box-shadow: inset 0 0 60px rgba(170,87,189,.14); -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent 92%); mask-image: linear-gradient(180deg, #000 55%, transparent 92%); }
  .sol-root .sol-horizon {
    position: absolute; left: 8%; right: 8%; top: 70%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.34), transparent);
    box-shadow: 0 0 12px rgba(245,197,96,.08);
  }
  .sol-root .sol-platform { display: none; }
  /* Mobile */
  .sol-root .sol-eyebrow { font-size: 12px; font-weight: 500 !important; letter-spacing: 0.26em; color: rgba(245,197,96,.85); }
  .sol-root .sol-h2 { font-size: clamp(24px, 6.4vw, 34px); line-height: 1.16; font-weight: 700 !important; letter-spacing: 0.005em; margin-top: 24px; }
  .sol-root .sol-h2 span { font-weight: 700 !important; }
  .sol-root .sol-tag { font-size: 20px; line-height: 1.4; font-style: italic; font-weight: 400 !important; color: #F6E9D2; margin-top: 28px; }
  .sol-root .sol-lead { font-size: 15px; line-height: 1.65; font-weight: 300 !important; color: rgba(255,255,255,.82); margin-top: 16px; }
  .sol-root .sol-grid { margin-top: 44px; }
  .sol-root .sol-card {
    position: relative; display: flex; flex-direction: column; align-items: center; text-align: center;
    border: 1px solid ${BORDER}; border-radius: 18px; padding: 22px 16px 20px;
    background: linear-gradient(180deg, rgba(78,46,120,.55), rgba(32,18,56,.72));
    -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
    box-shadow: 0 0 20px rgba(245,197,96,.16), inset 0 0 24px rgba(245,197,96,.06);
  }
  .sol-root .sol-icon { filter: drop-shadow(0 0 6px rgba(245,197,96,.45)); }
  .sol-root .sol-beam { display: none; }
  .sol-root .sol-card-line { position: absolute; top: -1px; left: 25%; right: 25%; height: 1px; background: linear-gradient(90deg, transparent, ${GOLD}, transparent); }
  .sol-root .sol-head { margin-top: 14px; display: flex; align-items: baseline; justify-content: center; gap: 0.6em; flex-wrap: wrap; }
  .sol-root .sol-n { font-size: 15px; font-weight: 600 !important; color: ${GOLD}; }
  .sol-root .sol-title { font-size: 15px; line-height: 1.25; font-weight: 600 !important; letter-spacing: 0.04em; color: #F4EBDD; }
  .sol-root .sol-desc { font-size: 14px; line-height: 1.5; font-weight: 300 !important; color: rgba(255,255,255,.78); margin-top: 8px; }
  .sol-root .sol-link { display: none; }
  .sol-root .sol-close { font-size: 24px; line-height: 1.35; font-style: italic; font-weight: 500 !important; color: #F3D98F; margin-top: 18px; }
  .sol-root .sol-close-wrap { margin-top: 56px; }

  .sol-root .sol-icon { width: 36px; height: 36px; }

  @keyframes sol-beam-pulse { from { opacity: .62; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .sol-root .sol-sparkle, .sol-root .sol-beam-cone, .sol-root .sol-beam-spot { animation: none; }
    .sol-root .sol-sparkle { opacity: .5; }
  }

  @media (min-width: 1024px) {
    /* Một đơn vị gốc duy nhất, co theo cả chiều rộng lẫn chiều cao khung nhìn (giống Hero dùng min(vw, vh)).
       Mọi cỡ chữ và khoảng cách bên dưới đều là bội số của --b, nên cả section vừa một màn hình. */
    .sol-root { --b: clamp(12px, min(1.05vw, 2.05svh), 19px); }
    .sol-root .sol-arch-outer { width: min(94vw, 1500px); height: min(94vw, 1500px); top: -67%; }
    .sol-root .sol-arch-inner { width: min(78vw, 1240px); height: min(78vw, 1240px); top: -56%; }
    .sol-root .sol-horizon { display: none; }
    .sol-root .sol-platform {
      display: block; position: relative; height: calc(var(--b) * 6.1); margin: calc(var(--b) * 1.4) auto 0;
      width: 100%; isolation: isolate;
    }
    .sol-root .sol-platform-aura {
      position: absolute; left: 50%; bottom: calc(var(--b) * 1.4); width: 96%; height: calc(var(--b) * 4);
      background: radial-gradient(closest-side, rgba(255,190,100,.32), rgba(255,170,80,.1) 60%, transparent);
      filter: blur(calc(var(--b) * .6)); transform: translateX(-50%);
    }
    .sol-root .sol-platform-halo {
      position: absolute; left: 50%; bottom: calc(var(--b) * -.2); width: 118%; height: calc(var(--b) * 3.4);
      transform: translateX(-50%); border-radius: 50%; border: 1px solid rgba(255,207,121,.2);
      box-shadow: 0 0 22px rgba(255,193,94,.12);
    }
    /* Chùm sáng dâng lên từ bệ, chạm đáy từng thẻ */
    .sol-root .sol-beam {
      display: block; position: absolute; left: 15%; top: 100%; width: 70%; height: calc(var(--b) * 5.1);
      transform-origin: 50% 100%; pointer-events: none; z-index: 0;
    }
    .sol-root .sol-beam-cone {
      position: absolute; inset: 0; filter: blur(calc(var(--b) * .3));
      background: linear-gradient(0deg, rgba(255,205,120,.62) 0%, rgba(255,205,120,.18) 55%, rgba(255,205,120,0) 100%);
      clip-path: polygon(30% 0, 70% 0, 100% 100%, 0 100%);
      animation: sol-beam-pulse 4.6s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -0.9s);
    }
    .sol-root .sol-beam-spot {
      position: absolute; left: 6%; right: 6%; bottom: calc(var(--b) * -.7); height: calc(var(--b) * 1.5);
      background: radial-gradient(closest-side, rgba(255,226,160,.95), rgba(255,190,90,.35) 55%, transparent);
      filter: blur(calc(var(--b) * .15));
      animation: sol-beam-pulse 4.6s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -0.9s);
    }
    .sol-root .sol-platform-top, .sol-root .sol-platform-mid, .sol-root .sol-platform-foot {
      position: absolute; left: 50%; transform: translateX(-50%); border-radius: 50%;
      border: 1px solid rgba(255,207,121,.94);
    }
    .sol-root .sol-platform-top::before {
      content: ''; position: absolute; inset: 0; border-radius: 50%;
      background: radial-gradient(60% 90% at 50% 20%, rgba(255,230,170,.28), transparent 70%);
    }
    .sol-root .sol-platform-top {
      bottom: calc(var(--b) * 2.05); width: 91%; height: calc(var(--b) * 1.6);
      background: linear-gradient(180deg, rgba(255,220,151,.25), rgba(75,35,60,.9) 48%, rgba(28,13,32,.98));
      box-shadow: 0 0 18px rgba(255,193,94,.38), inset 0 2px 12px rgba(255,226,173,.26);
    }
    .sol-root .sol-platform-mid {
      bottom: calc(var(--b) * 1.25); width: 96%; height: calc(var(--b) * 1.8);
      background: linear-gradient(180deg, #462139 0%, #231329 72%, #140b1c 100%);
      box-shadow: 0 8px 20px rgba(0,0,0,.55), inset 0 2px 4px rgba(255,217,139,.4);
    }
    .sol-root .sol-platform-foot {
      bottom: calc(var(--b) * .45); width: 100%; height: calc(var(--b) * 1.9);
      border-color: rgba(255,207,121,.62);
      background: linear-gradient(180deg, #28152c 0%, #160b1c 76%, #100817 100%);
      box-shadow: 0 10px 24px rgba(0,0,0,.48), 0 0 12px rgba(245,197,96,.2);
    }
    .sol-root .sol-platform-star {
      position: absolute; left: 50%; bottom: calc(var(--b) * .52); z-index: 2;
      color: #ffe7a2; font-size: calc(var(--b) * 2.8); line-height: 1;
      transform: translate(-50%, 50%); text-shadow: 0 0 12px #ffd46f, 0 0 25px rgba(255,190,90,.9);
    }
    .sol-root .sol-eyebrow { font-size: calc(var(--b) * 0.8); }
    .sol-root .sol-h2 { font-size: calc(var(--b) * 2.75); margin-top: calc(var(--b) * 1.2); }
    .sol-root .sol-tag { font-size: calc(var(--b) * 1.5); margin-top: calc(var(--b) * 1.3); }
    .sol-root .sol-lead { font-size: calc(var(--b) * 0.98); margin-top: calc(var(--b) * 0.8); }
    .sol-root .sol-grid { margin-top: calc(var(--b) * 2.2); }
    .sol-root .sol-card { padding: calc(var(--b) * 1.3) calc(var(--b) * 0.8) calc(var(--b) * 1.2); }
    .sol-root .sol-grid { margin-bottom: 0; }
    .sol-root .sol-icon { width: calc(var(--b) * 2.4); height: calc(var(--b) * 2.4); }
    .sol-root .sol-head { margin-top: calc(var(--b) * 0.8); gap: 0.5em; }
    .sol-root .sol-n, .sol-root .sol-title { font-size: calc(var(--b) * 0.95); }
    .sol-root .sol-desc { font-size: calc(var(--b) * 0.88); margin-top: calc(var(--b) * 0.5); }
    .sol-root .sol-link { display: block; position: absolute; top: 50%; left: 100%; width: var(--sol-gap); height: 1px; background: ${GOLD}66; }
    .sol-root .sol-link::after { content: ''; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; border-radius: 9999px; background: ${GOLD}; transform: translate(-50%, -50%); box-shadow: 0 0 8px ${GOLD}aa; }
    .sol-root .sol-close { font-size: calc(var(--b) * 2.4); margin-top: calc(var(--b) * 0.9); text-shadow: 0 0 20px rgba(245,197,96,.3); }
    .sol-root .sol-close-wrap { margin-top: calc(var(--b) * 2.6); }
    .sol-root .sol-pad { padding-top: calc(var(--b) * 0.8); padding-bottom: calc(var(--b) * 1.2); }
  }
`;

function Rule({ w, glow = false, delay = 0.2 }: { w: string; glow?: boolean; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="mx-auto block h-px"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={inView}
      transition={{ duration: 1, delay, ease: EASE }}
      style={{
        width: w,
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        boxShadow: glow ? `0 0 10px ${GOLD}66` : undefined,
      }}
    />
  );
}

function Star() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-[min(22em,75%)] items-center gap-[0.9em]">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}aa)` }} />
      <span style={{ color: GOLD, fontSize: "1em", lineHeight: 1 }}>✦</span>
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}aa, transparent)` }} />
    </div>
  );
}

export function SolutionSection() {
  useSolutionFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section className="sol-root relative isolate w-full overflow-hidden text-white">
        <style>{css}</style>

        {/* Lớp vòm và ánh sáng tạo chiều sâu như sân khấu trong thiết kế tham chiếu. */}
        <div className="sol-ambience" aria-hidden="true">
          <span className="sol-dome" />
          <span className="sol-arch sol-arch-outer" />
          <span className="sol-arch sol-arch-inner" />
          <span className="sol-horizon" />
          <svg className="sol-waves sol-waves-l" viewBox="0 0 300 300" preserveAspectRatio="none" fill="none">
            <path d="M0 300 C70 230 110 150 300 120" stroke="rgba(186,112,210,.35)" strokeWidth="1.2" />
            <path d="M0 300 C60 250 130 200 300 190" stroke="rgba(186,112,210,.22)" strokeWidth="1" />
            <path d="M0 260 C50 190 120 120 260 40" stroke="rgba(245,197,96,.14)" strokeWidth="1" />
          </svg>
          <svg className="sol-waves sol-waves-r" viewBox="0 0 300 300" preserveAspectRatio="none" fill="none">
            <path d="M0 300 C70 230 110 150 300 120" stroke="rgba(186,112,210,.35)" strokeWidth="1.2" />
            <path d="M0 300 C60 250 130 200 300 190" stroke="rgba(186,112,210,.22)" strokeWidth="1" />
            <path d="M0 260 C50 190 120 120 260 40" stroke="rgba(245,197,96,.14)" strokeWidth="1" />
          </svg>
          {sparkles.map(([l, t, sz, d], i) => (
            <span key={i} className="sol-sparkle" style={{ left: `${l}%`, top: `${t}%`, width: sz, height: sz, animationDelay: `${d}s` }} />
          ))}
        </div>

        <div className="sol-pad px-5 py-8 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-[1240px] text-center">
            {/* Tên phương pháp */}
            <motion.div {...rv(0, 10)} className="flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
              <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}99)` }} />
              <span className="sol-sans sol-eyebrow">INNER SAFETY METHOD™</span>
              <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, ${GOLD}99, transparent)` }} />
            </motion.div>

            {/* Tiêu đề */}
            <motion.h2 {...rv(0.12)} className="sol-sans sol-h2">
              <span className="block lg:whitespace-nowrap">
                <span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
              </span>
            </motion.h2>

            <motion.div {...rv(0.35, 6)} className="mt-5">
              <div aria-hidden="true" className="mx-auto flex w-[min(760px,86%)] items-center gap-[0.8em]" style={{ filter: `drop-shadow(0 0 8px ${GOLD}66)` }}>
                <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
                <span style={{ color: GOLD, fontSize: "0.9em", lineHeight: 1 }}>✦</span>
                <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
              </div>
            </motion.div>

            <motion.p {...rv(0.3)} className="sol-serif sol-tag [text-wrap:balance]">
              Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
            </motion.p>

            <motion.p {...rv(0.45)} className="sol-lead mx-auto max-w-[56em] [text-wrap:balance]">
              Trong 7 ngày, Beyond Fear đưa bạn đi qua một tiến trình giúp bạn nhận ra vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một lựa chọn mới.
            </motion.p>

            {/* 5 bước: sáng lên lần lượt, nối với nhau bằng đường kẻ và chấm vàng */}
            <motion.ol
              variants={listV}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="sol-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7"
              style={{ ["--sol-gap" as string]: "1.75rem" }}
              aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức"
            >
              {steps.map(({ n, title, desc, icon: Icon }, idx) => (
                <motion.li
                  key={n}
                  variants={cardV}
                  style={{ ["--i" as string]: idx }}
                  className="sol-card sm:last:col-span-2 sm:last:w-[calc(50%-0.5rem)] sm:last:justify-self-center lg:last:col-span-1 lg:last:w-auto lg:last:justify-self-stretch"
                >
                  <motion.span variants={beamV} aria-hidden="true" className="sol-beam">
                    <span className="sol-beam-cone" />
                    <span className="sol-beam-spot" />
                  </motion.span>
                  <span aria-hidden="true" className="sol-card-line" />
                  <Icon className="sol-icon" style={{ color: GOLD }} strokeWidth={1.3} aria-hidden="true" />
                  <div className="sol-sans sol-head">
                    <span className="sol-n">{n}</span>
                    <span className="sol-title">{title}</span>
                  </div>
                  <p className="sol-sans sol-desc [text-wrap:balance]">{desc}</p>
                  {n !== "05" && <motion.span variants={linkV} aria-hidden="true" className="sol-link" />}
                </motion.li>
              ))}
            </motion.ol>

            {/* Bệ trưng bày phát sáng nằm dưới hàng thẻ, như trong ảnh tham chiếu. */}
            <div className="sol-platform" aria-hidden="true">
              <span className="sol-platform-aura" />
              <span className="sol-platform-halo" />
              <span className="sol-platform-top" />
              <span className="sol-platform-mid" />
              <span className="sol-platform-foot" />
              <span className="sol-platform-star">✦</span>
            </div>

            {/* Câu kết: hiện sau cùng */}
            <motion.div {...rv(0.1)} className="sol-close-wrap">
              <Star />
              <p className="sol-serif sol-close [text-wrap:balance]">
                Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn vẫn là người cầm lái.
              </p>
              <div className="mt-5">
                <Rule w="min(640px, 80%)" delay={0.5} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
