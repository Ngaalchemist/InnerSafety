import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Eye, Heart, LogIn, Split, Sprout } from "lucide-react";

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
const INK = "#0D0916";
const BORDER = "rgba(185,138,245,0.35)";
const EASE = [0.22, 1, 0.36, 1] as const;

// Copy theo bản thiết kế bạn gửi.
const steps = [
  { n: "01", title: "NHẬN BIẾT", desc: "Nhìn thấy phản ứng cũ.", icon: Eye },
  { n: "02", title: "THẤU HIỂU", desc: "Hiểu điều đang bảo vệ bạn.", icon: Heart },
  { n: "03", title: "TRỞ VỀ GỐC RỄ", desc: "Chạm vào niềm tin cũ.", icon: Sprout },
  { n: "04", title: "LỰA CHỌN LẠI", desc: "Tạo một cách đáp lại mới.", icon: Split },
  { n: "05", title: "BƯỚC TỚI", desc: "Biến lựa chọn thành hành động.", icon: LogIn },
];

// Nhịp "sáng lần lượt": thẻ i sáng ở  START + i * STEP (giây). Chấm nối sáng ngay sau thẻ đó.
const LIGHT_START = 0.9;
const LIGHT_STEP = 0.8;
// Sau khi thẻ cuối bắt đầu sáng thì câu kết mới hiện (ms)
const CLOSE_AT_MS = (LIGHT_START + LIGHT_STEP * (steps.length - 1) + 0.8) * 1000;

// !important ở font-family/weight (và gắn cả vào span) để CSS chung của web không ghi đè.
const css = `
  .sol-root {
    font-family: 'Be Vietnam Pro', sans-serif;
    background:
      radial-gradient(55% 38% at 50% 8%, rgba(110,50,160,.3), transparent 72%),
      radial-gradient(50% 30% at 50% 100%, rgba(110,50,160,.18), transparent 72%),
      ${INK};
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
    background: linear-gradient(180deg, rgba(45,27,70,.55), rgba(22,13,38,.7));
  }
  .sol-root .sol-card-line { position: absolute; top: -1px; left: 25%; right: 25%; height: 1px; background: linear-gradient(90deg, transparent, ${GOLD}, transparent); }
  .sol-root .sol-head { margin-top: 14px; display: flex; align-items: baseline; justify-content: center; gap: 0.6em; flex-wrap: wrap; }
  .sol-root .sol-n { font-size: 15px; font-weight: 600 !important; color: ${GOLD}; }
  .sol-root .sol-title { font-size: 15px; line-height: 1.25; font-weight: 600 !important; letter-spacing: 0.04em; color: #F4EBDD; }
  .sol-root .sol-desc { font-size: 14px; line-height: 1.5; font-weight: 300 !important; color: rgba(255,255,255,.78); margin-top: 8px; }
  .sol-root .sol-link { display: none; }
  .sol-root .sol-close { font-size: 24px; line-height: 1.35; font-style: italic; font-weight: 500 !important; color: #F3D98F; margin-top: 18px; }
  .sol-root .sol-close-wrap { margin-top: 56px; }

  .sol-root .sol-icon { width: 36px; height: 36px; }

  /* Năm thẻ sáng lần lượt 01 → 05: viền chuyển sang vàng, toả sáng rồi giữ lại một vầng sáng nhẹ */
  .sol-root .sol-lit .sol-card {
    animation: sol-light 1.4s ease both;
    animation-delay: calc(${LIGHT_START}s + var(--i) * ${LIGHT_STEP}s);
  }
  .sol-root .sol-lit .sol-icon {
    animation: sol-icon 1.4s ease both;
    animation-delay: calc(${LIGHT_START}s + var(--i) * ${LIGHT_STEP}s);
  }
  @keyframes sol-light {
    0%   { border-color: ${BORDER}; box-shadow: 0 0 0 rgba(245,197,96,0); }
    45%  { border-color: ${GOLD}; box-shadow: 0 0 30px rgba(245,197,96,.38), inset 0 0 26px rgba(245,197,96,.1); }
    100% { border-color: rgba(245,197,96,.6); box-shadow: 0 0 16px rgba(245,197,96,.2), inset 0 0 14px rgba(245,197,96,.05); }
  }
  @keyframes sol-icon {
    0%   { filter: drop-shadow(0 0 0 rgba(245,197,96,0)); }
    45%  { filter: drop-shadow(0 0 10px rgba(245,197,96,.85)); }
    100% { filter: drop-shadow(0 0 4px rgba(245,197,96,.4)); }
  }
  @keyframes sol-link-on { from { opacity: .22; } to { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .sol-root .sol-lit .sol-card { animation: none; border-color: rgba(245,197,96,.55); }
    .sol-root .sol-lit .sol-icon { animation: none; }
    .sol-root .sol-lit .sol-link { animation: none !important; opacity: 1 !important; }
  }

  @media (min-width: 1024px) {
    /* Một đơn vị gốc duy nhất, co theo cả chiều rộng lẫn chiều cao khung nhìn (giống Hero dùng min(vw, vh)).
       Mọi cỡ chữ và khoảng cách bên dưới đều là bội số của --b, nên cả section vừa một màn hình. */
    .sol-root { --b: clamp(12px, min(1.05vw, 2.05svh), 19px); }
    .sol-root .sol-eyebrow { font-size: calc(var(--b) * 0.8); }
    .sol-root .sol-h2 { font-size: calc(var(--b) * 2.75); margin-top: calc(var(--b) * 1.2); }
    .sol-root .sol-tag { font-size: calc(var(--b) * 1.5); margin-top: calc(var(--b) * 1.3); }
    .sol-root .sol-lead { font-size: calc(var(--b) * 0.98); margin-top: calc(var(--b) * 0.8); }
    .sol-root .sol-grid { margin-top: calc(var(--b) * 2.2); }
    .sol-root .sol-card { padding: calc(var(--b) * 1.2) calc(var(--b) * 0.8) calc(var(--b) * 1.1); }
    .sol-root .sol-icon { width: calc(var(--b) * 2.4); height: calc(var(--b) * 2.4); }
    .sol-root .sol-head { margin-top: calc(var(--b) * 0.8); gap: 0.5em; }
    .sol-root .sol-n, .sol-root .sol-title { font-size: calc(var(--b) * 0.95); }
    .sol-root .sol-desc { font-size: calc(var(--b) * 0.88); margin-top: calc(var(--b) * 0.5); }
    .sol-root .sol-link { display: block; position: absolute; top: 50%; left: 100%; width: var(--sol-gap); height: 1px; background: ${GOLD}66; opacity: .22; }
    .sol-root .sol-link::after { content: ''; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; border-radius: 9999px; background: ${GOLD}; transform: translate(-50%, -50%); box-shadow: 0 0 8px ${GOLD}aa; }
    /* Chấm nối sáng ngay sau khi thẻ đứng trước nó sáng */
    .sol-root .sol-lit .sol-link {
      animation: sol-link-on .8s ease both;
      animation-delay: calc(${LIGHT_START}s + var(--i) * ${LIGHT_STEP}s + .6s);
    }
    .sol-root .sol-close { font-size: calc(var(--b) * 2.1); margin-top: calc(var(--b) * 0.9); }
    .sol-root .sol-close-wrap { margin-top: calc(var(--b) * 2.6); }
    .sol-root .sol-pad { padding-top: calc(var(--b) * 2.8); padding-bottom: calc(var(--b) * 2.8); }
  }
`;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
}

function useMotionKit() {
  const reduce = !!useReducedMotion();
  const desktop = useIsDesktop();
  const kit = useMemo(() => {
    const group = (delay: number, stagger: number): Variants => ({
      hidden: {},
      show: {
        transition: {
          delayChildren: !reduce && desktop ? delay : 0,
          staggerChildren: reduce ? 0 : stagger,
        },
      },
    });
    const fadeUp: Variants = {
      hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
      show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.8, ease: EASE } },
    };
    const card: Variants = {
      hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 22 },
      show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.7, ease: EASE } },
    };
    return { group, fadeUp, card };
  }, [reduce, desktop]);
  return { ...kit, reduce };
}

function Rule({ w, glow = false }: { w: string; glow?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="mx-auto block h-px"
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
  const k = useMotionKit();
  const vp = { once: true, amount: 0.2 } as const;

  // Năm thẻ: bắt đầu hiện + sáng lần lượt khi cuộn tới; câu kết hiện sau cùng
  const gridRef = useRef<HTMLOListElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.35 });
  const [closeShown, setCloseShown] = useState(false);
  useEffect(() => {
    if (!gridInView) return;
    const t = window.setTimeout(() => setCloseShown(true), k.reduce ? 0 : CLOSE_AT_MS);
    return () => window.clearTimeout(t);
  }, [gridInView, k.reduce]);

  return (
    <section className="sol-root relative isolate w-full overflow-hidden text-white">
      <style>{css}</style>

      <div className="sol-pad px-5 py-16 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-[1240px] text-center">
          {/* Nhóm đầu: tên phương pháp → tiêu đề → lời dẫn */}
          <motion.div variants={k.group(0, 0.12)} initial="hidden" whileInView="show" viewport={vp}>
            <motion.div variants={k.fadeUp} className="flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
              <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}99)` }} />
              <span className="sol-sans sol-eyebrow">INNER SAFETY METHOD™</span>
              <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, ${GOLD}99, transparent)` }} />
            </motion.div>

            <motion.h2 variants={k.fadeUp} className="sol-sans sol-h2">
              <span className="block lg:whitespace-nowrap">
                <span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
              </span>
            </motion.h2>

            <motion.div variants={k.fadeUp} className="mt-5">
              <Rule w="min(760px, 86%)" glow />
            </motion.div>

            <motion.p variants={k.fadeUp} className="sol-serif sol-tag [text-wrap:balance]">
              Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
            </motion.p>

            <motion.p variants={k.fadeUp} className="sol-lead mx-auto max-w-[56em] [text-wrap:balance]">
              Trong 7 ngày, Beyond Fear đưa bạn đi qua một tiến trình giúp bạn nhận ra vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một lựa chọn mới.
            </motion.p>
          </motion.div>

          {/* 5 bước: thẻ chữ, nối với nhau bằng đường kẻ và chấm vàng. Sáng lần lượt 01 → 05. */}
          <motion.ol
            ref={gridRef}
            variants={k.group(0.5, 0.1)}
            initial="hidden"
            animate={gridInView ? "show" : "hidden"}
            className={`sol-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7 ${gridInView ? "sol-lit" : ""}`}
            style={{ ["--sol-gap" as string]: "1.75rem" }}
            aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức"
          >
            {steps.map(({ n, title, desc, icon: Icon }, idx) => (
              <motion.li
                key={n}
                variants={k.card}
                style={{ ["--i" as string]: idx }}
                className="sol-card sm:last:col-span-2 sm:last:w-[calc(50%-0.5rem)] sm:last:justify-self-center lg:last:col-span-1 lg:last:w-auto lg:last:justify-self-stretch"
              >
                <span aria-hidden="true" className="sol-card-line" />
                <Icon className="sol-icon" style={{ color: GOLD }} strokeWidth={1.3} aria-hidden="true" />
                <div className="sol-sans sol-head">
                  <span className="sol-n">{n}</span>
                  <span className="sol-title">{title}</span>
                </div>
                <p className="sol-sans sol-desc [text-wrap:balance]">{desc}</p>
                {n !== "05" && <span aria-hidden="true" className="sol-link" />}
              </motion.li>
            ))}
          </motion.ol>

          {/* Câu kết: hiện cuối cùng, sau khi thẻ 05 đã sáng */}
          <motion.div
            className="sol-close-wrap"
            variants={k.group(0, 0.3)}
            initial="hidden"
            animate={closeShown ? "show" : "hidden"}
          >
            <motion.div variants={k.fadeUp}>
              <Star />
            </motion.div>
            <motion.p variants={k.fadeUp} className="sol-serif sol-close [text-wrap:balance]">
              Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn vẫn là người cầm lái.
            </motion.p>
            <motion.div variants={k.fadeUp} className="mt-5">
              <Rule w="min(640px, 80%)" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
