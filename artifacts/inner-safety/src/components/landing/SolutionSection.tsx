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
    boxShadow: ["0 0 0px rgba(245,197,96,0)", "0 0 30px rgba(245,197,96,0.38)", "0 0 0px rgba(245,197,96,0)"],
    transition: { duration: 1, ease: EASE, boxShadow: { duration: 1.4, times: [0, 0.4, 1] } },
  },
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

// !important ở font-family/weight (và gắn cả vào span) để CSS chung của web không ghi đè.
const css = `
  .sol-root {
    position: relative;
    background-color: #100817;
    background-image:
      radial-gradient(70% 56% at 50% 42%, rgba(92,36,116,.38), transparent 74%),
      radial-gradient(54% 35% at 50% 93%, rgba(149,81,43,.22), transparent 75%),
      linear-gradient(180deg, #12091b 0%, #170b20 58%, #100817 100%);
    font-family: 'Be Vietnam Pro', sans-serif;
    background:
      radial-gradient(55% 38% at 50% 8%, rgba(110,50,160,.3), transparent 72%),
      radial-gradient(50% 30% at 50% 100%, rgba(110,50,160,.18), transparent 72%);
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

  /* Vòm ánh sáng phía sau nội dung. */
  .sol-root .sol-ambience {
    position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: -1;
  }
  .sol-root .sol-arch {
    position: absolute; left: 50%; border: 1px solid rgba(245,197,96,.32);
    border-radius: 50%; transform: translateX(-50%);
    box-shadow: 0 0 24px rgba(245,197,96,.07), inset 0 0 32px rgba(170,87,189,.08);
  }
  .sol-root .sol-arch-outer { width: min(94vw, 1500px); height: min(94vw, 1500px); top: -59%; }
  .sol-root .sol-arch-inner { width: min(78vw, 1240px); height: min(78vw, 1240px); top: -49%; border-color: rgba(186,112,210,.18); }
  .sol-root .sol-horizon {
    position: absolute; left: 8%; right: 8%; top: 70%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.34), transparent);
    box-shadow: 0 0 22px rgba(245,197,96,.22);
  }
  .sol-root .sol-platform { display: none; }
  /* Mobile */
  .sol-root .sol-eyebrow { font-size: 12px; font-weight: 500 !important; letter-spacing: 0.26em; color: rgba(245,197,96,.85); }
  .sol-root .sol-h2 { font-size: clamp(24px, 6.4vw, 34px); line-height: 1.16; font-weight: 700 !important; letter-spacing: 0.005em; margin-top: 24px; }
  .sol-root .sol-h2 { font-family: 'Source Serif 4', Georgia, serif !important; letter-spacing: 0.025em; }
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
  .sol-root .sol-title { font-family: 'Source Serif 4', Georgia, serif !important; letter-spacing: 0.025em; }
  .sol-root .sol-desc { font-size: 14px; line-height: 1.5; font-weight: 300 !important; color: rgba(255,255,255,.78); margin-top: 8px; }
  .sol-root .sol-link { display: none; }
  .sol-root .sol-close { font-size: 24px; line-height: 1.35; font-style: italic; font-weight: 500 !important; color: #F3D98F; margin-top: 18px; }
  .sol-root .sol-close-wrap { margin-top: 56px; }

  .sol-root .sol-icon { width: 36px; height: 36px; }

  @media (min-width: 1024px) {
    /* Một đơn vị gốc duy nhất, co theo cả chiều rộng lẫn chiều cao khung nhìn (giống Hero dùng min(vw, vh)).
       Mọi cỡ chữ và khoảng cách bên dưới đều là bội số của --b, nên cả section vừa một màn hình. */
    .sol-root { --b: clamp(12px, min(1.05vw, 2.05svh), 19px); }
    .sol-root .sol-arch-outer { width: min(94vw, 1500px); height: min(94vw, 1500px); top: -67%; }
    .sol-root .sol-arch-inner { width: min(78vw, 1240px); height: min(78vw, 1240px); top: -56%; }
    .sol-root .sol-horizon { top: 67%; }
    .sol-root .sol-platform {
      display: block; position: relative; height: calc(var(--b) * 6.1); margin: calc(var(--b) * .1) auto 0;
      width: min(100%, 1180px); isolation: isolate;
    }
    .sol-root .sol-platform-glow {
      position: absolute; bottom: calc(var(--b) * 2.2); width: 16%; height: calc(var(--b) * 3.2);
      background: linear-gradient(0deg, rgba(255,198,108,.55), rgba(255,198,108,.15) 35%, transparent);
      filter: blur(calc(var(--b) * .85)); opacity: .82; transform: translateX(-50%);
    }
    .sol-root .sol-platform-glow-1 { left: 16%; }
    .sol-root .sol-platform-glow-2 { left: 50%; }
    .sol-root .sol-platform-glow-3 { left: 84%; }
    .sol-root .sol-platform-top, .sol-root .sol-platform-mid, .sol-root .sol-platform-foot {
      position: absolute; left: 50%; transform: translateX(-50%); border-radius: 50%;
      border: 1px solid rgba(255,207,121,.94);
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
      color: #ffe7a2; font-size: calc(var(--b) * 2.1); line-height: 1;
      transform: translate(-50%, 50%); text-shadow: 0 0 12px #ffd46f, 0 0 25px rgba(255,190,90,.9);
    }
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
    .sol-root .sol-link { display: block; position: absolute; top: 50%; left: 100%; width: var(--sol-gap); height: 1px; background: ${GOLD}66; }
    .sol-root .sol-link::after { content: ''; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; border-radius: 9999px; background: ${GOLD}; transform: translate(-50%, -50%); box-shadow: 0 0 8px ${GOLD}aa; }
    .sol-root .sol-close { font-size: calc(var(--b) * 2.1); margin-top: calc(var(--b) * 0.9); }
    .sol-root .sol-close-wrap { margin-top: calc(var(--b) * 2.6); }
    .sol-root .sol-pad { padding-top: calc(var(--b) * 2.8); padding-bottom: calc(var(--b) * 2.8); }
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
          <span className="sol-arch sol-arch-outer" />
          <span className="sol-arch sol-arch-inner" />
          <span className="sol-horizon" />
        </div>

        <div className="sol-pad px-5 py-16 sm:px-10 lg:px-12">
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

            <div className="mt-5">
              <Rule w="min(760px, 86%)" glow delay={0.35} />
            </div>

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
              {steps.map(({ n, title, desc, icon: Icon }) => (
                <motion.li
                  key={n}
                  variants={cardV}
                  className="sol-card sm:last:col-span-2 sm:last:w-[calc(50%-0.5rem)] sm:last:justify-self-center lg:last:col-span-1 lg:last:w-auto lg:last:justify-self-stretch"
                >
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
              <span className="sol-platform-glow sol-platform-glow-1" />
              <span className="sol-platform-glow sol-platform-glow-2" />
              <span className="sol-platform-glow sol-platform-glow-3" />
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
