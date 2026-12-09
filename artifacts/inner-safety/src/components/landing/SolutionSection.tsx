import React, { useEffect } from "react";
import { Eye, Heart, LogIn, Split, Sprout } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
// Nền poster đã xoá chữ (chỉ còn vòm, khung thẻ, chùm sáng, bệ trưng bày). Đặt file solution_bg.jpg vào thư mục @assets.
import bg from "@assets/solution_bg.jpg";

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
const EASE = [0.22, 1, 0.36, 1] as const;

// Copy theo bản thiết kế.
const steps = [
  { n: "01", title: "NHẬN BIẾT", desc: ["Nhìn thấy phản ứng cũ."], icon: Eye, x: 316.5 },
  { n: "02", title: "THẤU HIỂU", desc: ["Hiểu điều đang bảo vệ bạn."], icon: Heart, x: 581 },
  { n: "03", title: "TRỞ VỀ GỐC RỄ", desc: ["Chạm vào niềm tin cũ."], icon: Sprout, x: 839.5 },
  { n: "04", title: "LỰA CHỌN LẠI", desc: ["Tạo một cách đáp lại mới."], icon: Split, x: 1098.5 },
  { n: "05", title: "BƯỚC TỚI", desc: ["Biến lựa chọn", "thành hành động."], icon: LogIn, x: 1359.5 },
];
// Khung thẻ trong ảnh nền (px trên ảnh gốc 1672x941)
const FRAMES = [
  [197, 425, 239, 185],
  [464, 425, 234, 185],
  [723, 425, 233, 185],
  [981, 425, 235, 185],
  [1242, 425, 235, 185],
];

// Toạ độ ảnh gốc → %
const W = 1672;
const H = 941;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;
const centerAt = (x: number, y: number) => ({ left: px(x), top: py(y), transform: "translate(-50%,-50%)" } as const);
const topAt = (x: number, y: number) => ({ left: px(x), top: py(y), transform: "translateX(-50%)" } as const);

// ── Chuyển động: một lần kích hoạt, headline hiện TRƯỚC, rồi các phần còn lại nối theo từng nhịp chậm ──
const root = { hidden: {}, show: {} };
const itemV = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: { duration: 1.1, delay: d, ease: EASE },
  }),
};
const bgV = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.4, ease: "easeOut" } } };
const flashV = {
  hidden: { boxShadow: "0 0 0px rgba(245,197,96,0)" },
  show: (d: number) => ({
    boxShadow: ["0 0 0px rgba(245,197,96,0)", "0 0 44px rgba(245,197,96,0.55)", "0 0 0px rgba(245,197,96,0)"],
    transition: { duration: 1.6, delay: d, times: [0, 0.4, 1], ease: "easeInOut" },
  }),
};
const beamV = {
  hidden: { opacity: 0 },
  show: (d: number) => ({ opacity: [0, 0.9, 0], transition: { duration: 1.6, delay: d, times: [0, 0.4, 1] } }),
};
// Thứ tự (giây): headline dòng 1 → dòng 2 → tên phương pháp → câu nhấn → lời dẫn → năm thẻ 01..05 → câu kết
const T = { h1: 0.3, h2: 0.55, eyebrow: 1.1, tag: 1.6, lead: 1.9, cards: 2.4, step: 0.45, close: 4.8 };

// Lớp ngoài chỉ định vị (translate), lớp trong mới chạy chuyển động, tránh framer ghi đè transform.
function At({ pos, custom, className, as = "div", children }: { pos: React.CSSProperties; custom: number; className?: string; as?: "div" | "p" | "span"; children: React.ReactNode }) {
  const M = motion[as] as typeof motion.div;
  return (
    <div className="abs" style={pos}>
      <M variants={itemV} custom={custom} className={className} style={{ margin: 0 }}>
        {children}
      </M>
    </div>
  );
}

const css = `
  .sol-root { font-family: 'Be Vietnam Pro', sans-serif; background: ${INK}; }
  .sol-root .sol-sans, .sol-root .sol-sans span { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .sol-root .sol-serif, .sol-root .sol-serif span { font-family: 'Source Serif 4', Georgia, serif !important; }
  .sol-cream, .sol-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.14em 0.14em 0.02em; margin-right: -0.12em;
  }
  .sol-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .sol-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }

  /* ── Desktop: poster. Mọi cỡ chữ theo cqw của khung ảnh nên khớp ảnh ở mọi độ rộng ── */
  .sol-poster { position: relative; width: 100%; aspect-ratio: 1672 / 941; container-type: inline-size; overflow: hidden; }
  .sol-poster img.sol-bg {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; pointer-events: none;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 7%, #000 90%, transparent 100%);
    mask-image: linear-gradient(180deg, transparent 0, #000 7%, #000 90%, transparent 100%);
  }
  .sol-poster .abs { position: absolute; white-space: nowrap; text-align: center; }
  .sol-p-eyebrow { font-size: 1.02cqw; font-weight: 500 !important; letter-spacing: 0.3em; color: rgba(245,197,96,.92); }
  .sol-p-h1 { font-size: 3.05cqw; line-height: 1.15; font-weight: 700 !important; letter-spacing: 0.005em; }
  .sol-p-tag { font-size: 2.05cqw; line-height: 1.3; font-style: italic; font-weight: 400 !important; color: #F6E9D2; text-shadow: 0 0 18px rgba(245,197,96,.25); }
  .sol-p-lead { font-size: 1.14cqw; line-height: 1.72; font-weight: 300 !important; color: rgba(255,255,255,.86); }
  .sol-p-n { font-weight: 600 !important; color: ${GOLD}; }
  .sol-p-title { font-size: 1.24cqw; line-height: 1.2; font-weight: 600 !important; letter-spacing: 0.015em; color: #F4EBDD; }
  .sol-p-desc { font-size: 1.02cqw; line-height: 1.55; font-weight: 300 !important; color: rgba(255,255,255,.86); }
  .sol-p-close { font-size: 2.45cqw; line-height: 1.2; font-style: italic; font-weight: 400 !important; color: #F3D98F; text-shadow: 0 0 22px rgba(245,197,96,.28); }

  /* ── Mobile: thẻ xếp dọc, cùng bảng màu ── */
  .sol-m { padding: 56px 20px 64px; text-align: center;
    background: radial-gradient(70% 38% at 50% 12%, rgba(118,60,170,.42), transparent 75%), radial-gradient(60% 30% at 50% 100%, rgba(255,190,100,.1), transparent 75%), ${INK}; }
  .sol-m .sol-eyebrow { font-size: 12px; font-weight: 500 !important; letter-spacing: 0.26em; color: rgba(245,197,96,.9); }
  .sol-m .sol-h2 { font-size: clamp(24px, 6.4vw, 34px); line-height: 1.16; font-weight: 700 !important; margin-top: 20px; }
  .sol-m .sol-tag { font-size: 20px; line-height: 1.4; font-style: italic; color: #F6E9D2; margin-top: 24px; }
  .sol-m .sol-lead { font-size: 15px; line-height: 1.65; font-weight: 300 !important; color: rgba(255,255,255,.84); margin-top: 14px; }
  .sol-m .sol-grid { margin-top: 36px; display: grid; gap: 14px; grid-template-columns: 1fr; }
  @media (min-width: 560px) { .sol-m .sol-grid { grid-template-columns: 1fr 1fr; } }
  .sol-m .sol-card {
    border: 1px solid rgba(245,197,96,.5); border-radius: 18px; padding: 20px 16px;
    background: linear-gradient(180deg, rgba(50,28,82,.5), rgba(20,11,36,.7));
    box-shadow: 0 0 18px rgba(245,197,96,.12), inset 0 0 22px rgba(245,197,96,.05);
  }
  .sol-m .sol-title { font-size: 15px; font-weight: 600 !important; letter-spacing: 0.03em; color: #F4EBDD; }
  .sol-m .sol-n { color: ${GOLD}; font-weight: 600 !important; margin-right: 8px; }
  .sol-m .sol-desc { font-size: 14px; line-height: 1.5; font-weight: 300 !important; color: rgba(255,255,255,.82); margin-top: 6px; }
  .sol-m .sol-close { font-size: 22px; line-height: 1.35; font-style: italic; color: #F3D98F; margin-top: 44px; }
`;

function Mobile() {
  return (
    <div className="sol-m lg:hidden">
      <motion.div {...{ initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.9, ease: EASE } }}>
        <p className="sol-sans sol-eyebrow">INNER SAFETY METHOD™</p>
        <h2 className="sol-sans sol-h2">
          <span className="block"><span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span></span>
          <span className="block"><span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span></span>
        </h2>
        <p className="sol-serif sol-tag [text-wrap:balance]">Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.</p>
        <p className="sol-sans sol-lead mx-auto max-w-[34em] [text-wrap:balance]">
          Trong 7 ngày, Beyond Fear đưa bạn đi qua một tiến trình giúp bạn nhận ra vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một lựa chọn mới.
        </p>
      </motion.div>
      <ol className="sol-grid" aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức">
        {steps.map(({ n, title, desc, icon: Icon }) => (
          <motion.li
            key={n}
            className="sol-card sm:last:col-span-2"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Icon className="mx-auto" width={32} height={32} style={{ color: GOLD }} strokeWidth={1.3} aria-hidden="true" />
            <div className="sol-sans mt-3">
              <span className="sol-title"><span className="sol-n">{n}</span>{title}</span>
            </div>
            <p className="sol-sans sol-desc">{desc.join(" ")}</p>
          </motion.li>
        ))}
      </ol>
      <p className="sol-serif sol-close [text-wrap:balance]">Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn vẫn là người cầm lái.</p>
    </div>
  );
}

export function SolutionSection() {
  useSolutionFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section className="sol-root relative isolate w-full overflow-hidden text-white">
        <style>{css}</style>

        {/* Desktop: ảnh poster làm nền, chữ và icon thật đặt lên đúng vị trí. */}
        <motion.div
          className="sol-poster hidden lg:block"
          variants={root}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.img variants={bgV} className="sol-bg" src={bg} alt="" aria-hidden="true" draggable={false} />

          {/* Tên phương pháp */}
          <At as="p" pos={centerAt(838, 58)} custom={T.eyebrow} className="sol-sans sol-p-eyebrow">
            INNER SAFETY METHOD™
          </At>

          {/* Headline: hiện trước tiên */}
          <h2 className="sol-sans" aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức">
            <At as="span" pos={centerAt(838, 128)} custom={T.h1} className="sol-p-h1">
              <span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
            </At>
            <At as="span" pos={centerAt(838, 190)} custom={T.h2} className="sol-p-h1">
              <span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
            </At>
          </h2>

          <At as="p" pos={centerAt(838, 285)} custom={T.tag} className="sol-serif sol-p-tag">
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </At>

          <At as="p" pos={centerAt(838, 347)} custom={T.lead} className="sol-sans sol-p-lead">
            Trong 7 ngày, Beyond Fear đưa bạn đi qua một tiến trình giúp bạn nhận ra
            <br />
            vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một lựa chọn mới.
          </At>

          {/* Năm thẻ: nội dung hiện lần lượt 01 → 05, mỗi thẻ bừng sáng một nhịp, chùm sáng dưới thẻ chớp theo */}
          <ol aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức" style={{ position: "absolute", inset: 0, margin: 0, padding: 0, listStyle: "none" }}>
            {steps.map(({ n, title, desc, icon: Icon, x }, i) => {
              const d = T.cards + i * T.step;
              const [fx, fy, fw, fh] = FRAMES[i];
              return (
                <li key={n}>
                  <motion.span
                    aria-hidden="true"
                    variants={flashV}
                    custom={d}
                    style={{ position: "absolute", left: px(fx), top: py(fy), width: `${(fw / W) * 100}%`, height: `${(fh / H) * 100}%`, borderRadius: "1.1cqw", pointerEvents: "none" }}
                  />
                  <motion.span
                    aria-hidden="true"
                    variants={beamV}
                    custom={d}
                    style={{
                      position: "absolute", left: px(x - 70), top: py(600), width: `${(140 / W) * 100}%`, height: `${(80 / H) * 100}%`, pointerEvents: "none",
                      background: "radial-gradient(closest-side, rgba(255,214,140,.55), transparent)", filter: "blur(6px)",
                    }}
                  />
                  <At pos={centerAt(x, 468)} custom={d}>
                    <Icon style={{ width: "2.45cqw", height: "2.45cqw", color: GOLD, filter: "drop-shadow(0 0 6px rgba(245,197,96,.4))", display: "block" }} strokeWidth={1.3} aria-hidden="true" />
                  </At>
                  <At pos={centerAt(x, 516)} custom={d + 0.12} className="sol-sans sol-p-title">
                    <span className="sol-p-n">{n}</span>&nbsp;&nbsp;{title}
                  </At>
                  <At as="p" pos={topAt(x, 537)} custom={d + 0.24} className="sol-sans sol-p-desc">
                    {desc.map((l, k) => (
                      <span key={k} className="block">{l}</span>
                    ))}
                  </At>
                </li>
              );
            })}
          </ol>

          <At as="p" pos={centerAt(838, 873)} custom={T.close} className="sol-serif sol-p-close">
            Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn vẫn là người cầm lái.
          </At>
        </motion.div>

        <Mobile />
      </section>
    </MotionConfig>
  );
}
