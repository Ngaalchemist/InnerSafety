import { useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";

// Cùng hệ font và màu với Hero: Be Vietnam Pro + Source Serif 4, vàng #F5C560, nền #0D0916.
// ID riêng + đủ trọng lượng (kể cả chữ nghiêng thật cho Be Vietnam Pro), để không phụ thuộc link font mà Hero đã nạp.
const FONT_ID = "font-beyond-fear-bigidea";
function useHeroFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,600;1,700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";

// Chuyển động: chậm, nhẹ, chỉ opacity/transform; tự tắt khi người dùng bật "giảm chuyển động".
const EASE = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, margin: "0px 0px -12% 0px" };
const rv = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 0.9, delay, ease: EASE },
});
const listV = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const itemV = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

const symptoms = ["Trì hoãn", "Tự nghi ngờ", "Kiểm soát", "Làm hài lòng", "Thu mình", "Quay về điều quen thuộc"];

// Cỡ chữ và khoảng cách tính bằng px (mobile) và clamp theo vw (desktop từ 1024px),
// bám nhịp: hook → thở → body → thở lớn → insight → thở lớn → reveal.
// !important ở font-family/weight để CSS chung của web không ghi đè (giống Hero).
const css = `
  .bi-section { font-family: 'Be Vietnam Pro', sans-serif; }
  .bi-section p { font-family: 'Be Vietnam Pro', sans-serif !important; font-weight: 300; }
  .bi-section p.bi-body { font-weight: 400; }
  .bi-section .bi-display,
  .bi-section .bi-display span { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .bi-section .bi-hook span { font-weight: 600 !important; }
  .bi-section .bi-display .bi-st1,
  .bi-section .bi-display .bi-st1 span { font-weight: 600 !important; }
  .bi-section .bi-display .bi-st2,
  .bi-section .bi-display .bi-st2 span { font-weight: 700 !important; }
  .bi-section .bi-serif { font-family: 'Source Serif 4', Georgia, serif !important; font-style: italic; font-weight: 400 !important; }

  .bi-cream, .bi-gold, .bi-champ {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.14em 0.14em 0.02em; margin-right: -0.12em;
  }
  .bi-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .bi-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  .bi-champ { background-image: linear-gradient(180deg, #FFF6E0 0%, #F4DDA6 100%); }

  .bi-content { font-size: 16px; }

  /* Vòng vô cực "thở" rất chậm */
  @keyframes bi-breathe { from { opacity: .55; transform: scale(.985); } to { opacity: 1; transform: scale(1.02); } }
  .bi-breathe { transform-box: fill-box; transform-origin: center; animation: bi-breathe 7s ease-in-out infinite alternate; }
  @media (prefers-reduced-motion: reduce) { .bi-breathe { animation: none; } }

  /* Eyebrow */
  .bi-section .bi-eyebrow { font-size: 12px; font-weight: 500; letter-spacing: 0.22em; color: rgba(245,197,96,.82); }
  /* Hook */
  .bi-section .bi-hook { font-size: 36px; line-height: 1.1; font-weight: 600 !important; letter-spacing: -0.015em; margin-top: 22px; }
  /* Body */
  .bi-section .bi-copy { font-size: 16px; line-height: 1.6; }
  .bi-section .bi-b1 { margin-top: 24px; }
  .bi-section .bi-b2 { margin-top: 16px; }
  /* Insight (2 dòng đọc như một statement) */
  .bi-section .bi-st1 { font-size: 24px; line-height: 1.12; font-weight: 600 !important; letter-spacing: 0.01em; }
  .bi-section .bi-st2 { font-size: 27px; line-height: 1.08; font-weight: 700 !important; letter-spacing: 0.01em; margin-top: 6px; }
  .bi-section .bi-orn { margin-top: 36px; }
  .bi-section .bi-stmt { margin-top: 22px; }
  .bi-section .bi-pills { margin-top: 28px; }
  /* "Tôi gọi đó là" + reveal */
  .bi-section .bi-intro-wrap { margin-top: 44px; }
  .bi-section .bi-intro { font-size: 15px; font-weight: 400 !important; color: rgba(255,248,235,.72); letter-spacing: 0.02em; }
  .bi-section .bi-reveal,
  .bi-section .bi-reveal span { font-family: 'Be Vietnam Pro', sans-serif !important; font-style: italic; }
  .bi-section .bi-reveal { font-size: 44px; line-height: 1.05; font-weight: 700 !important; letter-spacing: -0.01em; margin-top: 22px; }
  .bi-section .bi-rule { margin-top: 14px; }
  /* Câu kết */
  .bi-section .bi-close-wrap { margin-top: 30px; max-width: 840px; }

  @media (min-width: 1024px) {
    .bi-content { font-size: clamp(14px, 1.1vw, 18px); }
    .bi-section .bi-eyebrow { font-size: clamp(12px, 0.9vw, 14px); }
    .bi-section .bi-hook { font-size: clamp(44px, 3.5vw, 58px); margin-top: 26px; }
    .bi-section .bi-copy { font-size: clamp(15px, 1.35vw, 19px); }
    .bi-section .bi-b1 { margin-top: clamp(28px, 2.2vw, 36px); }
    .bi-section .bi-b2 { margin-top: clamp(18px, 1.4vw, 22px); }
    .bi-section .bi-orn { margin-top: 26px; }
    .bi-section .bi-stmt { margin-top: 26px; }
    .bi-section .bi-st1 { font-size: clamp(30px, 2.4vw, 40px); }
    .bi-section .bi-st2 { font-size: clamp(34px, 2.9vw, 48px); margin-top: 8px; }
    .bi-section .bi-pills { margin-top: 34px; }
    .bi-section .bi-intro-wrap { margin-top: clamp(52px, 3.8vw, 64px); }
    .bi-section .bi-intro { font-size: clamp(15px, 1.1vw, 18px); }
    .bi-section .bi-reveal { font-size: clamp(48px, 4.2vw, 68px); margin-top: 24px; }
    .bi-section .bi-rule { margin-top: 18px; }
    .bi-section .bi-close-wrap { margin-top: clamp(34px, 2.6vw, 42px); max-width: 800px; }
    .bi-section .bi-pad { padding-top: clamp(110px, 8.5vw, 140px); padding-bottom: clamp(110px, 8.5vw, 140px); }
  }
`;

/** Vòng vô cực phát sáng phía sau câu chốt: hai lớp mờ, không có nét sắc, vùng giao nhau ở giữa được làm mờ để chữ luôn nổi rõ. */
function InfinityGlow() {
  // Vòng dẹt hơn, ôm khối tiêu đề thay vì vươn lên đè chữ phía trên/dưới
  const d =
    "M500 110C430 20 190 0 160 110C190 220 430 200 500 110C570 20 810 0 840 110C810 220 570 200 500 110Z";
  return (
    <svg
      viewBox="0 0 1000 220"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:w-[120%]"
    >
      <defs>
        <linearGradient id="bi-loop-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7C4DCC" />
          <stop offset="0.5" stopColor={GOLD} />
          <stop offset="1" stopColor="#7C4DCC" />
        </linearGradient>
        <filter id="bi-loop-blur-wide" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="bi-loop-blur-soft" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        {/* Làm mờ vùng giao nhau ở giữa để không xuyên qua chữ */}
        <radialGradient id="bi-loop-fade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.22" stopColor="#222" />
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="bi-loop-mask" maskUnits="userSpaceOnUse" x="0" y="-40" width="1000" height="300">
          <rect x="0" y="-40" width="1000" height="300" fill="url(#bi-loop-fade)" />
        </mask>
      </defs>
      <g mask="url(#bi-loop-mask)" className="bi-breathe">
        <path d={d} stroke="url(#bi-loop-grad)" strokeWidth="22" strokeOpacity="0.2" filter="url(#bi-loop-blur-wide)" />
        <path d={d} stroke="url(#bi-loop-grad)" strokeWidth="3" strokeOpacity="0.3" filter="url(#bi-loop-blur-soft)" />
      </g>
    </svg>
  );
}

function Ornament() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-[min(22em,80%)] items-center gap-[0.9em]">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}aa)` }} />
      <span style={{ color: GOLD, fontSize: "1em", lineHeight: 1 }}>✦</span>
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}aa, transparent)` }} />
    </div>
  );
}

export function BigIdeaSection() {
  useHeroFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section className="bi-section relative isolate flex w-full flex-col items-center overflow-hidden text-white lg:min-h-[100svh] lg:justify-center">
        <style>{css}</style>

        {/* Nền tím phát sáng ở giữa */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: "radial-gradient(60% 52% at 50% 46%, rgba(110,50,160,.3), transparent 72%)" }}
        />

        <div className="bi-content bi-pad w-full px-5 py-16 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-[1240px] text-center">
            {/* Eyebrow có đường kẻ hai bên */}
            <motion.div {...rv(0, 10)} className="flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
              <span aria-hidden="true" className="h-px w-[4em] sm:w-[6em]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}99)` }} />
              <span className="bi-eyebrow uppercase">BEYOND FEAR™</span>
              <span aria-hidden="true" className="h-px w-[4em] sm:w-[6em]" style={{ background: `linear-gradient(90deg, ${GOLD}99, transparent)` }} />
            </motion.div>

            {/* Hook */}
            <motion.h2 {...rv(0.12)} className="bi-display bi-hook">
              <span className="bi-cream">Bạn không </span>
              <span className="bi-gold italic">thiếu kiến thức.</span>
            </motion.h2>

            {/* Nghịch lý: body rộng tối đa ~1050px, 1 dòng mỗi câu trên desktop */}
            <div className="mx-auto max-w-[40em] lg:max-w-[1100px]">
              <motion.p {...rv(0.3)} className="bi-body bi-copy bi-b1 text-white/75 [text-wrap:pretty] lg:whitespace-nowrap">
                Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu rất nhiều về bản thân.
              </motion.p>
              <motion.p {...rv(0.48)} className="bi-body bi-copy bi-b2 text-white/75 [text-wrap:pretty] lg:whitespace-nowrap">
                Nhưng đến lúc thật sự phải bước tới,{" "}
                <span className="bi-serif" style={{ color: "#F3D98F" }}>
                  bạn vẫn có thể trì hoãn, tự nghi ngờ, kiểm soát, thu mình hoặc quay về điều quen thuộc.
                </span>
              </motion.p>
            </div>

            <motion.div {...rv(0.6, 8)} className="bi-orn">
              <Ornament />
            </motion.div>

            {/* Câu chốt + vòng vô cực: hai dòng hiện lần lượt */}
            <div className="bi-stmt relative mx-auto max-w-[1100px]">
              <InfinityGlow />
              <h3 className="bi-display">
                <motion.span {...rv(0, 14)} className="bi-st1 block lg:whitespace-nowrap">
                  <span className="bi-cream">HIỂU RẤT NHIỀU KHÔNG CÓ NGHĨA</span>
                </motion.span>
                <motion.span {...rv(0.2, 14)} className="bi-st2 block lg:whitespace-nowrap">
                  <span className="bi-champ">NHỮNG PHẢN ỨNG CŨ ĐÃ NGỪNG CẦM LÁI.</span>
                </motion.span>
              </h3>
            </div>

            {/* 6 biểu hiện: hiện lần lượt từng pill */}
            <motion.ul
              variants={listV}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              aria-label="Những biểu hiện của sinh tồn chạy ngầm"
              className="bi-pills flex flex-wrap items-center justify-center gap-x-[0.9em] gap-y-[0.7em]"
            >
              {symptoms.map((s, i) => (
                <motion.li variants={itemV} key={s} className="flex items-center gap-[0.9em]">
                  <span
                    className="rounded-full border px-[1.1em] py-[0.5em] text-[0.74em] font-medium uppercase tracking-[0.14em] text-white/90"
                    style={{ borderColor: `${GOLD}66` }}
                  >
                    {s}
                  </span>
                  {i < symptoms.length - 1 && (
                    <span aria-hidden="true" className="hidden lg:block" style={{ color: GOLD }}>•</span>
                  )}
                </motion.li>
              ))}
            </motion.ul>

            {/* Đặt tên khái niệm: lead-in nhỏ, reveal lớn nhất section */}
            <motion.div {...rv(0, 10)} className="bi-intro-wrap flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
              <span aria-hidden="true" className="h-px w-[3em] sm:w-[5em]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}66)` }} />
              <span className="bi-serif bi-intro">Tôi gọi đó là</span>
              <span aria-hidden="true" className="h-px w-[3em] sm:w-[5em]" style={{ background: `linear-gradient(90deg, ${GOLD}66, transparent)` }} />
            </motion.div>

            {/* Reveal: hiện từ hơi mờ và phóng nhẹ về đúng cỡ */}
            <motion.p
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
              className="bi-reveal"
            >
              <span className="bi-gold">SINH TỒN CHẠY NGẦM</span>
            </motion.p>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={inView}
              transition={{ duration: 1, delay: 0.55, ease: EASE }}
              aria-hidden="true"
              className="bi-rule mx-auto h-px w-[min(34em,90%)]"
              style={{
                background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
                boxShadow: `0 0 8px ${GOLD}55`,
              }}
            />

            <motion.div {...rv(0.2)} className="bi-close-wrap mx-auto">
              <p className="bi-body bi-copy text-white/75 [text-wrap:pretty]">
                Có thể vấn đề không phải bạn cần học thêm.
              </p>
              <p className="bi-body bi-copy mt-[0.3em] text-white/75 [text-wrap:pretty]">
                Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
