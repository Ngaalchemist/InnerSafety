import React, { useEffect, useRef } from "react";
import { Eye, Heart, LogIn, Split, Sprout } from "lucide-react";
import { motion, MotionConfig, useInView } from "framer-motion";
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
  { n: "02", title: "THẤU HIỂU", desc: ["Hiểu điều phản ứng đó đang cố bảo vệ bạn."], icon: Heart, x: 581 },
  { n: "03", title: "TRỞ VỀ GỐC RỄ", desc: ["Chạm vào niềm tin cũ và nhu cầu nằm phía dưới."], icon: Sprout, x: 839.5 },
  { n: "04", title: "LỰA CHỌN LẠI", desc: ["Đáp ứng nhu cầu theo cách mới và lựa chọn lại niềm tin mình muốn sống theo."], icon: Split, x: 1098.5 },
  { n: "05", title: "BƯỚC TỚI", desc: ["Đưa điều mới vào hành động."], icon: LogIn, x: 1359.5 },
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
  .sol-root { font-family: 'Be Vietnam Pro', sans-serif; }
  @media (min-width: 1024px) { .sol-root { padding-top: clamp(24px, 4vw, 72px); padding-bottom: clamp(56px, 8vw, 150px); } }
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
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 20%, #000 87%, transparent 100%);
    mask-image: linear-gradient(180deg, transparent 0, #000 20%, #000 87%, transparent 100%);
  }
  .sol-poster .abs { position: absolute; white-space: nowrap; text-align: center; }
  .sol-p-eyebrow { font-size: 1.02cqw; font-weight: 500 !important; letter-spacing: 0.3em; color: rgba(245,197,96,.92); }
  .sol-p-h1 { font-size: 3.05cqw; line-height: 1.15; font-weight: 700 !important; letter-spacing: 0.005em; }
  .sol-p-tag { font-size: 2.05cqw; line-height: 1.3; font-style: italic; font-weight: 400 !important; color: #F6E9D2; text-shadow: 0 0 18px rgba(245,197,96,.25); }
  .sol-p-lead { font-size: 1.14cqw; line-height: 1.72; font-weight: 300 !important; color: rgba(255,255,255,.86); }
  .sol-p-n { font-weight: 600 !important; color: ${GOLD}; }
  .sol-p-title { font-size: 1.24cqw; line-height: 1.2; font-weight: 600 !important; letter-spacing: 0.015em; color: #F4EBDD; }
  .sol-p-desc { font-size: 0.92cqw; line-height: 1.4; font-weight: 300 !important; color: rgba(255,255,255,.86); text-wrap: balance; overflow-wrap: break-word; }
  .sol-p-close { font-size: 2.45cqw; line-height: 1.2; font-style: italic; font-weight: 400 !important; color: #F3D98F; text-shadow: 0 0 22px rgba(245,197,96,.28); }

  /* ── Lớp "sống": chạy lặp vô hạn sau khi phần mở màn xong (class sol-live bật khi section vào khung nhìn) ──
     Tất cả là lớp phủ trong suốt đặt trên ảnh nền, không dịch chuyển chữ hay khung thẻ nên không bao giờ lệch. */
  .sol-poster .sol-fx { position: absolute; pointer-events: none; opacity: 0; }
  .sol-poster .abs, .sol-poster .sol-fx { pointer-events: none; }
  .sol-live .sol-fx { animation-fill-mode: both; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }

  /* Chùm sáng và điểm chạm trên bệ thở nhẹ, lệch nhịp từng cái */
  .sol-live .sol-fx-beam { animation-name: sol-breathe; animation-duration: 5.2s; animation-direction: alternate; animation-delay: calc(5s + var(--i) * 0.7s); }
  .sol-live .sol-fx-pool { animation-name: sol-breathe; animation-duration: 4.2s; animation-direction: alternate; animation-delay: calc(5s + var(--i) * 0.55s); }
  @keyframes sol-breathe { from { opacity: .15; transform: scale(.92); } to { opacity: .95; transform: scale(1.08); } }

  /* Vệt sáng chạy qua 5 thẻ 01 → 05, lặp lại mỗi 11 giây */
  .sol-live .sol-fx-wave { animation-name: sol-wave; animation-duration: 11s; animation-delay: calc(6.5s + var(--i) * 0.55s); animation-timing-function: ease-out; }
  @keyframes sol-wave {
    0% { opacity: 0; box-shadow: 0 0 0 rgba(245,197,96,0); border-color: rgba(255,224,150,0); }
    5% { opacity: 1; box-shadow: 0 0 38px rgba(245,197,96,.5), inset 0 0 26px rgba(245,197,96,.14); border-color: rgba(255,224,150,.95); }
    16% { opacity: 0; box-shadow: 0 0 0 rgba(245,197,96,0); border-color: rgba(255,224,150,0); }
    100% { opacity: 0; }
  }

  /* Bụi vàng bay lên từ các chùm sáng */
  .sol-live .sol-fx-dust { width: .42cqw; height: .42cqw; border-radius: 9999px; background: #FFE6A8; box-shadow: 0 0 .7cqw .15cqw rgba(255,214,130,.8);
    animation-name: sol-rise; animation-duration: var(--dur); animation-delay: calc(5.5s + var(--d)); animation-timing-function: ease-out; }
  @keyframes sol-rise {
    0% { opacity: 0; transform: translate(0, 0) scale(.6); }
    15% { opacity: .95; }
    100% { opacity: 0; transform: translate(var(--dx), -3.3cqw) scale(1); }
  }

  /* Ngôi sao giữa bệ đập nhẹ như nhịp thở */
  .sol-live .sol-fx-star { animation-name: sol-star; animation-duration: 3.6s; animation-direction: alternate; animation-delay: 5s; }
  @keyframes sol-star { from { opacity: .25; transform: scale(.75); } to { opacity: 1; transform: scale(1.35); } }

  /* Hạt sáng lấp lánh trong vòm */
  .sol-live .sol-fx-twinkle { width: .3cqw; height: .3cqw; border-radius: 9999px; background: #FFE6A8; box-shadow: 0 0 .5cqw .1cqw rgba(255,214,130,.7);
    animation-name: sol-twinkle; animation-duration: 3.8s; animation-delay: calc(4.5s + var(--d)); }
  @keyframes sol-twinkle { 0%, 100% { opacity: 0; transform: scale(.6); } 50% { opacity: .95; transform: scale(1.3); } }

  /* Đèn rọi theo con trỏ chuột */
  .sol-poster .sol-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .6s ease; mix-blend-mode: screen;
    background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(245,197,96,.14), rgba(160,90,210,.07) 14cqw, transparent 26cqw); }
  .sol-poster:hover .sol-spot { opacity: 1; }

  /* Rê chuột vào thẻ: thẻ sáng lên */
  .sol-poster .sol-hit { position: absolute; pointer-events: auto; border-radius: 1.1cqw; border: 1px solid transparent;
    transition: box-shadow .45s ease, border-color .45s ease, background .45s ease; cursor: default; }
  .sol-poster .sol-hit:hover { border-color: rgba(255,224,150,.9); box-shadow: 0 0 34px rgba(245,197,96,.42), inset 0 0 26px rgba(245,197,96,.12); background: rgba(245,197,96,.05); }

  @media (prefers-reduced-motion: reduce) {
    .sol-poster .sol-fx, .sol-poster .sol-spot { display: none !important; }
    .sol-poster .sol-hit { transition: none; }
  }

  /* ── Mobile: thẻ xếp dọc, cùng bảng màu ── */
  .sol-m { padding: 56px 20px 64px; text-align: center;
    background: radial-gradient(70% 38% at 50% 12%, rgba(118,60,170,.42), transparent 75%), radial-gradient(60% 30% at 50% 100%, rgba(255,190,100,.1), transparent 75%); }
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
          <span className="block"><span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG TỰ ĐỘNG</span></span>
          <span className="block"><span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span></span>
        </h2>
        <p className="sol-serif sol-tag [text-wrap:balance]">Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.</p>
        <p className="sol-sans sol-lead mx-auto max-w-[34em] [text-wrap:balance]">
          INNER SAFETY METHOD™ là một tiến trình 5 bước giúp bạn nhận ra vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một cách đáp lại khác.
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
      <p className="sol-serif sol-close [text-wrap:balance]">Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn mới là người cầm lái.</p>
    </div>
  );
}

const BEAM_X = [316.5, 581, 839.5, 1098.5, 1359.5];
// Bụi vàng: [chỉ số chùm, lệch x (px ảnh), độ trễ (s), thời lượng (s), trôi ngang (cqw)]
const DUST: [number, number, number, number, number][] = [
  [0, -20, 0, 6.5, 0.8], [0, 18, 3.1, 7.5, -0.6], [1, 0, 1.2, 7, 0.5], [1, -26, 4.4, 6.2, -0.9], [2, 14, 0.4, 7.8, -0.5],
  [2, -18, 2.9, 6.6, 0.9], [2, 26, 5.2, 7.2, 0.4], [3, -10, 1.8, 6.8, 0.7], [3, 22, 4.8, 7.4, -0.8], [4, 0, 0.9, 7.1, -0.6], [4, -22, 3.7, 6.4, 0.8],
];
// Hạt lấp lánh trong vòm: [x, y (px ảnh), độ trễ]
const TWINKLE: [number, number, number][] = [
  [140, 120, 0], [260, 300, 1.4], [420, 40, 2.6], [1250, 90, 0.8], [1420, 250, 2.1], [1540, 140, 3.3], [90, 520, 1.9], [1590, 560, 0.5], [700, 30, 3.0], [1010, 22, 1.1],
];

export function SolutionSection() {
  useSolutionFonts();
  const posterRef = useRef<HTMLDivElement>(null);
  const live = useInView(posterRef, { once: true, amount: 0.35 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = posterRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <MotionConfig reducedMotion="user">
      <section className="sol-root relative isolate w-full overflow-hidden text-white">
        <style>{css}</style>

        {/* Desktop: ảnh poster làm nền, chữ và icon thật đặt lên đúng vị trí. */}
        <motion.div
          ref={posterRef}
          onMouseMove={onMove}
          className={`sol-poster hidden lg:block${live ? " sol-live" : ""}`}
          variants={root}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.img variants={bgV} className="sol-bg" src={bg} alt="" aria-hidden="true" draggable={false} />

          {/* Lớp "sống": chùm sáng thở, vệt sáng chạy qua thẻ, bụi vàng bay lên, sao đập, hạt lấp lánh */}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <span className="sol-spot" />
            {BEAM_X.map((x, i) => (
              <React.Fragment key={x}>
                <span className="sol-fx sol-fx-beam" style={{ ["--i" as string]: i, left: px(x - 90), top: py(575), width: `${(180 / W) * 100}%`, height: `${(110 / H) * 100}%`,
                  background: "radial-gradient(closest-side, rgba(255,205,120,.5), transparent)", filter: "blur(8px)" }} />
                <span className="sol-fx sol-fx-pool" style={{ ["--i" as string]: i, left: px(x - 75), top: py(652), width: `${(150 / W) * 100}%`, height: `${(30 / H) * 100}%`,
                  background: "radial-gradient(closest-side, rgba(255,232,170,.95), rgba(255,190,90,.3) 60%, transparent)", filter: "blur(3px)" }} />
                <span className="sol-fx sol-fx-wave" style={{ ["--i" as string]: i, left: px(FRAMES[i][0]), top: py(FRAMES[i][1]), width: `${(FRAMES[i][2] / W) * 100}%`, height: `${(FRAMES[i][3] / H) * 100}%`,
                  borderRadius: "1.1cqw", border: "1px solid rgba(255,224,150,0)" }} />
              </React.Fragment>
            ))}
            {DUST.map(([bi, dx, d, dur, drift], k) => (
              <span key={k} className="sol-fx sol-fx-dust" style={{ ["--d" as string]: `${d}s`, ["--dur" as string]: `${dur}s`, ["--dx" as string]: `${drift}cqw`, left: px(BEAM_X[bi] + dx), top: py(655) }} />
            ))}
            <span className="sol-fx sol-fx-star" style={{ left: px(838 - 55), top: py(722 - 55), width: `${(110 / W) * 100}%`, height: `${(110 / H) * 100}%`,
              background: "radial-gradient(closest-side, rgba(255,226,150,.85), rgba(255,190,90,.25) 55%, transparent)", filter: "blur(4px)" }} />
            {TWINKLE.map(([x, y, d], k) => (
              <span key={k} className="sol-fx sol-fx-twinkle" style={{ ["--d" as string]: `${d}s`, left: px(x), top: py(y) }} />
            ))}
          </div>

          {/* Vùng rê chuột trên từng thẻ */}
          {FRAMES.map(([fx, fy, fw, fh], i) => (
            <span key={i} className="sol-hit" style={{ left: px(fx), top: py(fy), width: `${(fw / W) * 100}%`, height: `${(fh / H) * 100}%` }} />
          ))}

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
                  <At as="p" pos={{ ...topAt(x, 535), width: "13cqw", whiteSpace: "normal" }} custom={d + 0.24} className="sol-sans sol-p-desc">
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
