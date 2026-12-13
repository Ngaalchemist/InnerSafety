import React, { useEffect } from "react";
import { Flower2, Infinity as InfinityIcon } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
// Nền poster đã xoá chữ (chỉ còn hai cái cây, vòm mây và các đường kẻ vàng). Đặt file rootcause_bg.jpg vào thư mục @assets.
import bg from "@assets/rootcause_bg.jpg";

const FONT_ID = "font-beyond-fear-rootcause";
function useRcFonts() {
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

const pills = ["Trì hoãn", "Kiểm soát", "Làm hài lòng", "Thu mình"];

// Toạ độ ảnh gốc 1672x941 → %
const W = 1672;
const H = 941;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;
const leftAt = (x: number, y: number) => ({ left: px(x), top: py(y), transform: "translateY(-50%)" } as const);
const centerAt = (x: number, y: number) => ({ left: px(x), top: py(y), transform: "translate(-50%,-50%)" } as const);

// Chuyển động: một lần kích hoạt, tiêu đề hiện trước, rồi từng phần nối theo nhịp chậm.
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
const bgV = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.6, ease: "easeOut" } } };
const iconGlowV = {
  hidden: { opacity: 0 },
  show: (d: number) => ({ opacity: [0, 0.9, 0.35], transition: { duration: 1.8, delay: d, times: [0, 0.4, 1] } }),
};
// Thứ tự (giây): tiêu đề → nhãn mục → đoạn 1 → 4 pill → đoạn 2 → câu trích → Rễ Sợ Hãi → Rễ An Toàn
const T = { h: 0.3, eyebrow: 1.0, p1: 1.4, pill: 1.8, pillStep: 0.14, p2: 2.6, quote: 3.0, left: 3.6, right: 4.4 };

// Lớp ngoài chỉ định vị, lớp trong mới chạy chuyển động (tránh framer ghi đè transform)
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
  .rc-root { font-family: 'Be Vietnam Pro', sans-serif; }
  /* Kéo poster lên một chút để nối với section phía trên, nhưng luôn nhỏ hơn khoảng đệm dưới của
     Problem (tối thiểu 96px) nên không bao giờ chạm vào chữ. */
  @media (min-width: 1024px) {
    .rc-root { margin-top: clamp(-72px, -4vw, -48px); }
  }
  @media (min-width: 1024px) { .rc-root { padding-bottom: clamp(40px, 6vw, 110px); } }
  .rc-root .rc-sans { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .rc-root .rc-serif, .rc-root .rc-serif span { font-family: 'Source Serif 4', Georgia, serif !important; }
  .rc-cream, .rc-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 0.12em 0.04em;
  }
  .rc-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .rc-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }

  /* ── Desktop: poster. Cỡ chữ theo cqw của khung ảnh nên khớp ảnh ở mọi độ rộng ── */
  .rc-poster { position: relative; width: 100%; aspect-ratio: 1672 / 941; container-type: inline-size; overflow: hidden; }
  .rc-poster img.rc-bg {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; pointer-events: none;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 66%, transparent 100%);
    mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 66%, transparent 100%);
  }
  .rc-poster .abs { position: absolute; white-space: nowrap; }
  .rc-p-eyebrow { font-size: 1.14cqw; font-weight: 600 !important; letter-spacing: 0.26em; color: ${GOLD}; text-transform: uppercase; }
  .rc-p-h { font-size: 3.8cqw; line-height: 1.1; font-weight: 700 !important; letter-spacing: -0.005em; }
  .rc-p-body { font-size: 1.34cqw; line-height: 1.55; font-weight: 400 !important; color: rgba(255,255,255,.92); }
  .rc-p-pill {
    display: inline-flex; align-items: center; justify-content: center; font-size: 1.22cqw; font-style: italic; font-weight: 400 !important; color: #F6E3BC;
    border: 1px solid rgba(245,197,96,.75); border-radius: 9999px; padding: 0.55cqw 1.4cqw; background: rgba(245,197,96,.05);
    box-shadow: 0 0 12px rgba(245,197,96,.12);
  }
  .rc-p-dot { color: ${GOLD}; font-size: 1.1cqw; margin: 0 0.9cqw; }
  .rc-p-quote { font-size: 1.95cqw; line-height: 1.32; font-style: italic; font-weight: 500 !important; color: #F3CB8E; text-shadow: 0 0 20px rgba(245,197,96,.2); }
  .rc-p-label { font-size: 2.05cqw; font-weight: 600 !important; line-height: 1.1; }
  .rc-p-desc { font-size: 1.4cqw; line-height: 1.38; font-style: italic; font-weight: 400 !important; color: rgba(255,255,255,.9); }
  .rc-rule { display: inline-block; height: 1px; vertical-align: middle; width: 2.8cqw; margin: 0 1.2cqw; }

  /* ── Mobile: xếp dọc, cùng bảng màu ── */
  .rc-m { padding: 56px 20px 60px; }
  .rc-m .rc-eyebrow { font-size: 12px; font-weight: 600 !important; letter-spacing: 0.22em; color: ${GOLD}; text-transform: uppercase; }
  .rc-m h2 { font-size: clamp(28px, 7.4vw, 40px); line-height: 1.18; font-weight: 700 !important; margin-top: 16px; letter-spacing: -0.01em; }
  .rc-m .rc-p { font-size: 15.5px; line-height: 1.65; color: rgba(255,255,255,.9); margin-top: 16px; }
  .rc-m .rc-pill { display: inline-block; font-size: 14px; font-style: italic; color: #F6E3BC; border: 1px solid rgba(245,197,96,.7); border-radius: 9999px; padding: 6px 16px; }
  .rc-m .rc-quote { font-size: 21px; line-height: 1.4; font-style: italic; font-weight: 500 !important; color: #F3CB8E; margin-top: 20px; }
  /* Cắt ảnh poster lấy phần hai cái cây (x 720→1672, y 0→640) */
  .rc-m .rc-crop { margin: 28px -20px 0; aspect-ratio: 952 / 640; background-size: 175.6% auto; background-position: 100% 0; }
  .rc-m .rc-lab-title { font-size: 20px; font-weight: 600 !important; }
  .rc-m .rc-lab-desc { font-size: 15px; line-height: 1.45; font-style: italic; color: rgba(255,255,255,.88); margin-top: 6px; }
`;

const labels = [
  { Icon: InfinityIcon, title: "Rễ Sợ Hãi", lines: ["Hành động chủ yếu để tránh bất an,", "thất bại hoặc bị từ chối."], gold: false, x: 970, ix: 964, d: T.left },
  { Icon: Flower2, title: "Rễ Vững Vàng", lines: ["Hành động dựa trên giá trị cá nhân", "điều mình mong muốn", "và hướng đi mình muốn xây dựng."], gold: true, x: 1383, ix: 1380, d: T.right },
];

function Mobile() {
  const rv = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.9, ease: EASE } };
  return (
    <div className="rc-m lg:hidden" style={{ ["--bg" as string]: `url(${bg})` }}>
      <style>{`.rc-m .rc-crop { background-image: var(--bg); }`}</style>
      <motion.div {...rv}>
        <p className="rc-sans rc-eyebrow">Gốc rễ của vòng lặp sinh tồn</p>
        <h2 className="rc-sans">
          <span className="rc-cream">Vì sao chúng ta cứ quay về những </span>
          <span className="rc-gold">khuôn mẫu cũ?</span>
        </h2>
        <div aria-hidden="true" className="mt-5 h-px w-full" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
        <p className="rc-sans rc-p">Khi đối diện với điều chưa chắc chắn, chúng ta thường quay về những gì quen thuộc - đơn giản vì chúng dễ dự đoán hơn điều mới.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-3 rc-serif">
          {pills.map((p, i) => (
            <React.Fragment key={p}>
              <span className="rc-pill">{p}</span>
            </React.Fragment>
          ))}
        </div>
        <p className="rc-sans rc-p">Không phải vì đó nhất thiết là điều mình muốn. <br /> Mà vì điều từng quen thuộc thường tạo cảm giác dễ kiểm soát hơn điều chưa biết.</p>
        <p className="rc-serif rc-quote">Điều từng giúp bạn thích nghi trong quá khứ có thể đang giới hạn cách bạn sống hôm nay.</p>
      </motion.div>
      <motion.div {...rv} className="rc-crop" role="img" aria-label="Rễ sợ hãi và rễ an toàn" />
      <div className="mt-6 grid grid-cols-2 gap-4 text-center">
        {labels.map(({ Icon, title, lines, gold }) => (
          <motion.div key={title} {...rv}>
            <Icon className="mx-auto h-9 w-9" strokeWidth={1.2} style={{ color: gold ? GOLD : "#E9D8C8" }} aria-hidden="true" />
            <p className="rc-sans rc-lab-title mt-2" style={{ color: gold ? GOLD : "#fff" }}>{title}</p>
            <p className="rc-serif rc-lab-desc">{lines.join(" ")}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function RootCauseSection() {
  useRcFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section className="rc-root relative isolate w-full overflow-hidden text-[#F6EFE6]">
        <style>{css}</style>

        <motion.div className="rc-poster hidden lg:block" variants={root} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
          <motion.img variants={bgV} className="rc-bg" src={bg} alt="" aria-hidden="true" draggable={false} />

          <At as="p" pos={leftAt(73, 90)} custom={T.eyebrow} className="rc-sans rc-p-eyebrow">
            Gốc rễ của vòng lặp sinh tồn
          </At>

          <h2 className="rc-sans" aria-label="Vì sao chúng ta cứ quay về những khuôn mẫu cũ?">
            <At as="span" pos={leftAt(75, 172)} custom={T.h} className="rc-p-h">
              <span className="rc-cream">Vì sao chúng ta cứ</span>
            </At>
            <At as="span" pos={leftAt(75, 243)} custom={T.h + 0.18} className="rc-p-h">
              <span className="rc-cream">quay về những </span>
              <span className="rc-gold">khuôn</span>
            </At>
            <At as="span" pos={leftAt(75, 313)} custom={T.h + 0.36} className="rc-p-h">
              <span className="rc-gold">mẫu cũ?</span>
            </At>
          </h2>

          <At as="p" pos={leftAt(75, 450)} custom={T.p1} className="rc-sans rc-p-body">
            Khi đối diện với điều chưa chắc chắn, chúng ta thường
            <br />
            quay về những cách quen thuộc từng giúp mình cảm thấy
            <br />
            dễ kiểm soát hơn.
          </At>

          {/* Bốn pill: x trái từng pill trên ảnh gốc */}
          {pills.map((p, i) => {
            const xs = [77, 238, 404, 596];
            return (
              <React.Fragment key={p}>
                <At as="span" pos={leftAt(xs[i], 550)} custom={T.pill + i * T.pillStep} className="rc-serif rc-p-pill">
                  {p}
                </At>
                {i < pills.length - 1 && (
                  <At as="span" pos={centerAt([220, 386, 580][i], 550)} custom={T.pill + i * T.pillStep + 0.07} className="rc-p-dot">
                    •
                  </At>
                )}
              </React.Fragment>
            );
          })}

          <At as="p" pos={leftAt(75, 634)} custom={T.p2} className="rc-sans rc-p-body">
            Không phải vì đó là điều bạn thật sự muốn — mà vì điều
            <br />
            quen thuộc thường dễ dự đoán hơn điều mới.
          </At>

          <At as="p" pos={leftAt(75, 745)} custom={T.quote} className="rc-serif rc-p-quote">
            Điều từng bảo vệ bạn trong quá khứ có thể
            <br />
            đang giới hạn những lựa chọn của bạn hôm nay.
          </At>

          {/* Hai nhãn dưới cây */}
          {labels.map(({ Icon, title, lines, gold, x, ix, d }) => (
            <React.Fragment key={title}>
              <motion.span
                aria-hidden="true"
                variants={iconGlowV}
                custom={d}
                style={{
                  position: "absolute", ...centerAt(ix, 641), width: "7cqw", height: "7cqw", pointerEvents: "none",
                  background: gold ? "radial-gradient(closest-side, rgba(245,197,96,.45), transparent)" : "radial-gradient(closest-side, rgba(170,110,210,.28), transparent)",
                }}
              />
              <At pos={centerAt(ix, 641)} custom={d}>
                <Icon style={{ width: "3.3cqw", height: "3.3cqw", display: "block", color: gold ? GOLD : "#E9D8C8" }} strokeWidth={1.2} aria-hidden="true" />
              </At>
              <At pos={centerAt(x, 697)} custom={d + 0.15} className="rc-sans rc-p-label">
                <span className="rc-rule" style={{ background: gold ? GOLD : "rgba(255,255,255,.4)" }} />
                <span style={{ color: gold ? GOLD : "#F6EFE6" }}>{title}</span>
                <span className="rc-rule" style={{ background: gold ? GOLD : "rgba(255,255,255,.4)" }} />
              </At>
              <At as="p" pos={{ ...centerAt(x + 8, 745 + (lines.length - 1) * 15.5), textAlign: "center" }} custom={d + 0.3} className="rc-serif rc-p-desc">
                {lines.map((l, k) => (
                  <span key={k} className="block">{l}</span>
                ))}
              </At>
            </React.Fragment>
          ))}
        </motion.div>

        <Mobile />
      </section>
    </MotionConfig>
  );
}
