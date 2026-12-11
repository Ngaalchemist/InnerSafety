import React, { useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight, BookOpen, CalendarDays, Gift, Headphones, Laptop, Layers, RefreshCw, Scale, ShieldCheck, Sprout, Users, Zap,
} from "lucide-react";
// Ảnh bộ sản phẩm: giữ nguyên file cũ beyond-fear-included-bundle.png cùng thư mục với file này.
import bundleImage from "./beyond-fear-included-bundle.png";

// Cùng hệ font và màu với các section khác: Be Vietnam Pro, vàng #F5C560, nền dùng chung của trang (không tô nền riêng để không lộ đường ngăn giữa các section).
const FONT_ID = "font-beyond-fear-included";
function useIncludedFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap";
    document.head.appendChild(link);
  }, []);
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Nội dung đúng theo poster.
const core = [
  { Icon: CalendarDays, title: "7 Buổi Học & Thực Hành Có Hướng Dẫn", desc: "Hành trình 7 ngày giúp bạn nhận diện khuôn mẫu, hiểu điều phía sau và thực hành lựa chọn mới." },
  { Icon: BookOpen, title: "Sổ Thực Hành Beyond Fear™", desc: "Bộ câu hỏi và bài tập để nhìn rõ vòng lặp và tạo phản ứng khác." },
  { Icon: Users, title: "Cộng Đồng Học Viên", desc: "Không gian riêng để chia sẻ, trao đổi và đồng hành cùng nhau." },
  { Icon: Sprout, title: "21 Ngày Tiếp Tục Beyond Fear™", desc: "Các bài thực hành ngắn giúp bạn củng cố và biến kiến thức thành thói quen." },
];
const gifts = [
  { Icon: Gift, title: "5 Phút Trở Về Với Chính Mình" },
  { Icon: Headphones, title: "Audio Buổi Tối — “Tôi Đủ”" },
  { Icon: Scale, title: "Nặng Hay Nhẹ? — Công Cụ Ra Quyết Định" },
  { Icon: RefreshCw, title: "Công Cụ Ngắt Vòng Suy Nghĩ" },
];
const benefits = [
  { Icon: Laptop, title: "Học online", desc: "mọi lúc, mọi nơi" },
  { Icon: Zap, title: "Truy cập ngay", desc: "sau khi đăng ký" },
  { Icon: ShieldCheck, title: "Hoàn tiền 7 ngày", desc: "nếu không phù hợp" },
  { Icon: Users, title: "Cộng đồng riêng", desc: "hỗ trợ 24/7" },
  { Icon: Layers, title: "Bài học ngắn gọn", desc: "dễ hiểu, dễ áp dụng" },
];

// Hiện dần khi cuộn tới, mỗi khối một nhịp; headline luôn hiện trước các phần còn lại.
const reveal = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.95, delay, ease: EASE },
});
const slide = (fromX: number, delay: number) => ({
  initial: { opacity: 0, x: fromX, filter: "blur(5px)" },
  whileInView: { opacity: 1, x: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const css = `
  .inc { position: relative; isolation: isolate; overflow: hidden; color: #fff8ed; font-family: 'Be Vietnam Pro', system-ui, sans-serif; padding: 64px 0 88px; }
  .inc *, .inc *::before, .inc *::after { box-sizing: border-box; }
  .inc-in { position: relative; z-index: 1; width: min(100% - 48px, 1120px); margin-inline: auto; }

  /* Khói tím trôi chậm phía sau, trong suốt để hoà với nền chung */
  .inc-wisp { position: absolute; z-index: 0; pointer-events: none; border-radius: 50%; filter: blur(70px); opacity: .55; animation: inc-drift 26s ease-in-out infinite alternate; }
  .inc-wisp.a { width: 46vw; height: 30vw; left: -10vw; top: -6vw; background: radial-gradient(closest-side, rgba(150,60,150,.55), transparent); }
  .inc-wisp.b { width: 40vw; height: 26vw; right: -12vw; top: 34%; background: radial-gradient(closest-side, rgba(120,60,170,.45), transparent); animation-duration: 32s; animation-delay: -9s; }
  .inc-wisp.c { width: 44vw; height: 24vw; left: 20%; bottom: -8vw; background: radial-gradient(closest-side, rgba(130,50,140,.4), transparent); animation-duration: 30s; animation-delay: -15s; }
  @keyframes inc-drift { from { transform: translate3d(-2vw, 0, 0) scale(1); } to { transform: translate3d(3vw, 2vw, 0) scale(1.12); } }

  .inc-cream, .inc-gold { -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: .12em .1em .12em .02em; margin-right: -.1em; }
  .inc-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .inc-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  .inc-gold.shimmer { background-image: linear-gradient(105deg, #FFE08A 0%, #E9A93A 38%, #FFF6D0 50%, #E9A93A 62%, #FFE08A 100%); background-size: 260% 100%; background-position: 100% 0; animation: inc-shimmer 9s ease-in-out 3s infinite; }
  @keyframes inc-shimmer { 0% { background-position: 100% 0; } 22%, 100% { background-position: 0% 0; } }


  /* ── Phần mở đầu: tiêu đề "Bộ Công Cụ BEYOND FEAR™" + ảnh bộ sản phẩm ── */
  .inc-show { position: relative; text-align: center; margin-bottom: clamp(56px, 8vw, 104px); }
  .inc-show-h { position: relative; z-index: 2; margin: 0; color: #FFDCAA; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(30px, 4.3vw, 58px); line-height: 1.06; font-weight: 500; text-shadow: 0 2px 18px rgba(240,180,108,.28); }
  .inc-show-h strong { display: block; font-size: 1.1em; font-weight: 600; letter-spacing: -.025em; }
  .inc-ribbon { display: inline-flex; align-items: center; gap: 16px; margin-top: 18px; padding: 10px clamp(16px, 2.2vw, 36px); border-radius: 100px; position: relative; overflow: hidden;
    background: linear-gradient(100deg, #E5A05F, #FFD18B, #E6A15D); color: #21121B; font-size: clamp(12px, 1.6vw, 23px); font-weight: 800; letter-spacing: .02em; box-shadow: 0 2px 26px rgba(238,177,92,.35); }
  .inc-ribbon i { font-style: normal; font-size: .65em; animation: inc-twinkle 2.8s ease-in-out infinite; }
  .inc-ribbon i:last-child { animation-delay: -1.4s; }
  .inc-ribbon::after { content: ""; position: absolute; top: 0; bottom: 0; width: 30%; left: -40%; background: linear-gradient(105deg, transparent, rgba(255,255,255,.6), transparent); transform: skewX(-18deg); animation: inc-shine 6s ease-in-out 2.5s infinite; }
  @keyframes inc-twinkle { 0%, 100% { opacity: .45; transform: scale(.8) rotate(0); } 50% { opacity: 1; transform: scale(1.35) rotate(18deg); } }
  .inc-art { position: relative; z-index: 1; margin: clamp(10px, 2vw, 26px) auto 0; width: 100%; aspect-ratio: 1672 / 941; }
  .inc-halo { position: absolute; z-index: -1; left: 50%; top: 50%; width: 62%; aspect-ratio: 1; transform: translate(-50%, -50%); border: 1px solid rgba(255,195,106,.45); border-radius: 50%;
    box-shadow: 0 0 60px rgba(237,170,92,.22), inset 0 0 60px rgba(230,160,92,.12); pointer-events: none; animation: inc-halo 5.5s ease-in-out infinite; }
  @keyframes inc-halo { 0%, 100% { opacity: .45; transform: translate(-50%, -50%) scale(.97); } 50% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); } }
  .inc-art img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; user-select: none;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%), linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%);
    -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%), linear-gradient(180deg, transparent 0, #000 9%, #000 91%, transparent 100%); mask-composite: intersect; }
  .inc-spark { position: absolute; z-index: 2; width: 5px; height: 5px; border-radius: 50%; pointer-events: none; background: #FFDD96; box-shadow: 0 0 12px 4px rgba(252,178,84,.55); opacity: 0; animation: inc-spark 5s ease-in-out infinite; animation-delay: calc(var(--i) * -.9s); }
  @keyframes inc-spark { 0%, 100% { opacity: 0; transform: translateY(10px) scale(.7); } 50% { opacity: 1; transform: translateY(-14px) scale(1.25); } }
  /* Ánh sáng lướt nhẹ qua màn hình laptop */
  .inc-scan { position: absolute; z-index: 2; left: 30.5%; top: 4.5%; width: 37%; height: 43%; overflow: hidden; pointer-events: none; border-radius: 1.2%; }
  .inc-scan::after { content: ""; position: absolute; top: 0; bottom: 0; width: 25%; left: -30%; background: linear-gradient(100deg, transparent, rgba(255,205,140,.16), transparent); transform: skewX(-14deg); animation: inc-scan 7s ease-in-out 2s infinite; }
  @keyframes inc-scan { 0% { left: -30%; } 35%, 100% { left: 120%; } }

  .inc-eyebrow { text-align: center; font-size: 13px; font-weight: 500; letter-spacing: .55em; padding-left: .55em; color: rgba(245,197,96,.95); margin: 0; }
  .inc-h, .inc-cta h2 { text-wrap: balance; }
  .inc-h { text-align: center; margin: 14px 0 0; font-weight: 700; line-height: 1.15; letter-spacing: -.005em; font-size: clamp(30px, 4.4vw, 50px); }

  .inc-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 52px; align-items: start; }
  .inc-coltitle { display: flex; align-items: center; gap: 18px; margin: 0 0 22px; font-size: clamp(20px, 2.4vw, 27px); font-weight: 600; color: #FFF8ED; letter-spacing: .005em; }
  .inc-coltitle::after { content: ""; flex: 0 0 68px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, #E9B04D, #FFD98A); box-shadow: 0 0 10px rgba(245,197,96,.5); transform-origin: left; animation: inc-line 6s ease-in-out infinite; }
  @keyframes inc-line { 0%, 100% { transform: scaleX(1); opacity: .9; } 50% { transform: scaleX(1.35); opacity: 1; } }
  .inc-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }

  .inc-card { position: relative; display: grid; grid-template-columns: 56px 1px minmax(0, 1fr); align-items: center; gap: 20px; padding: 16px 22px 16px 24px; border-radius: 14px;
    border: 1px solid rgba(245,197,96,.22); background: linear-gradient(135deg, rgba(255,255,255,.055), rgba(255,255,255,.015)); box-shadow: inset 0 0 24px rgba(245,197,96,.025);
    transition: border-color .4s ease, box-shadow .4s ease, background .4s ease; overflow: hidden; }
  .inc-card::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 35%, rgba(255,226,160,.14) 50%, transparent 65%); transform: translateX(-120%); }
  .inc-card:hover { border-color: rgba(255,224,150,.7); box-shadow: 0 0 30px rgba(245,197,96,.2), inset 0 0 28px rgba(245,197,96,.07); background: linear-gradient(135deg, rgba(255,255,255,.075), rgba(245,197,96,.035)); }
  .inc-card:hover::before { transform: translateX(120%); transition: transform 1s ease; }
  .inc-card.gift { padding-block: 22px; }
  .inc-ico { display: grid; place-items: center; width: 56px; height: 56px; color: #F5C560; filter: drop-shadow(0 0 7px rgba(245,197,96,.35)); animation: inc-ico 5.2s ease-in-out infinite; animation-delay: calc(var(--i) * .7s); transition: transform .4s ease; }
  .inc-ico svg { width: 42px; height: 42px; }
  .inc-card:hover .inc-ico { transform: scale(1.12) rotate(-3deg); color: #FFE7A6; }
  @keyframes inc-ico { 0%, 100% { filter: drop-shadow(0 0 4px rgba(245,197,96,.25)); } 50% { filter: drop-shadow(0 0 13px rgba(245,197,96,.75)); } }
  .inc-div { width: 1px; align-self: stretch; margin-block: 4px; background: linear-gradient(180deg, transparent, rgba(245,197,96,.5), transparent); }
  .inc-card h3 { margin: 0; font-size: clamp(15px, 1.7vw, 19px); line-height: 1.25; font-weight: 700; color: #FFF8ED; }
  .inc-card.gift h3 { font-weight: 600; font-size: clamp(15px, 1.6vw, 18px); }
  .inc-card p { margin: 4px 0 0; font-size: clamp(12.5px, 1.3vw, 14.5px); line-height: 1.4; font-weight: 300; color: rgba(255,255,255,.78); }

  /* CTA */
  .inc-cta { text-align: center; margin-top: clamp(64px, 9vw, 112px); }
  .inc-cta h2 { margin: 0; font-weight: 700; line-height: 1.2; font-size: clamp(30px, 4.6vw, 52px); }
  .inc-cta h2 span.block { display: block; }
  .inc-refund { margin: 16px 0 0; font-size: clamp(18px, 2.4vw, 27px); font-style: italic; font-weight: 300; color: rgba(255,248,237,.88); }
  .inc-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 20px; width: min(100%, 630px); height: clamp(64px, 7.2vw, 78px); margin-top: 38px; padding: 0 28px; border-radius: 24px; overflow: hidden;
    color: #2A1A0F; font-family: inherit; font-weight: 700; font-size: clamp(16px, 2.3vw, 26px); letter-spacing: .01em; text-decoration: none; cursor: pointer; border: 0;
    background: linear-gradient(180deg, #FFE7A8 0%, #F5C560 55%, #E5A94A 100%); box-shadow: 0 10px 34px rgba(245,170,70,.3), inset 0 1px 0 rgba(255,255,255,.55); animation: inc-glow 3.8s ease-in-out infinite; }
  .inc-btn::after { content: ""; position: absolute; top: 0; bottom: 0; width: 38%; left: -50%; pointer-events: none; background: linear-gradient(105deg, transparent, rgba(255,255,255,.65), transparent); transform: skewX(-18deg); animation: inc-shine 5.2s ease-in-out 2s infinite; }
  .inc-btn svg { width: 1.15em; height: 1.15em; transition: transform .3s ease; }
  .inc-btn:hover svg { transform: translateX(7px); }
  .inc-btn:focus-visible { outline: 2px solid #FFE7A8; outline-offset: 4px; }
  @keyframes inc-glow { 0%, 100% { box-shadow: 0 10px 30px rgba(245,170,70,.26), inset 0 1px 0 rgba(255,255,255,.55); } 50% { box-shadow: 0 12px 52px rgba(255,190,90,.55), inset 0 1px 0 rgba(255,255,255,.6); } }
  @keyframes inc-shine { 0% { left: -50%; } 28%, 100% { left: 130%; } }

  /* Quyền lợi */
  .inc-ben { list-style: none; margin: clamp(56px, 8vw, 96px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .inc-ben li { position: relative; text-align: center; padding: 6px 12px; }
  .inc-ben li + li::before { content: ""; position: absolute; left: 0; top: 8px; bottom: 8px; width: 1px; background: linear-gradient(180deg, transparent, rgba(245,197,96,.4), transparent); }
  .inc-ben .ic { display: grid; place-items: center; width: 60px; height: 60px; margin: 0 auto 12px; color: #F5C560; filter: drop-shadow(0 0 8px rgba(245,197,96,.4)); animation: inc-float 6s ease-in-out infinite; animation-delay: calc(var(--i) * -1.2s); transition: color .3s; }
  .inc-ben .ic svg { width: 52px; height: 52px; }
  .inc-ben li:hover .ic { color: #FFE7A6; }
  @keyframes inc-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  .inc-ben strong { display: block; font-size: clamp(14px, 1.6vw, 19px); line-height: 1.25; font-weight: 700; color: #FFF8ED; }
  .inc-ben span.d { display: block; margin-top: 5px; font-size: clamp(12.5px, 1.35vw, 15.5px); line-height: 1.4; font-weight: 300; color: rgba(255,255,255,.75); }

  @media (max-width: 900px) {
    .inc { padding: 48px 0 64px; }
    .inc-cols { grid-template-columns: 1fr; gap: 36px; margin-top: 40px; }
    .inc-ben { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 28px; }
    .inc-ben li + li::before { display: none; }
    .inc-ben li:last-child { grid-column: 1 / -1; }
  }
  @media (max-width: 520px) {
    .inc-card { grid-template-columns: 44px 1px minmax(0, 1fr); gap: 14px; padding: 14px 16px; }
    .inc-ico { width: 44px; height: 44px; } .inc-ico svg { width: 32px; height: 32px; }
    .inc-eyebrow { letter-spacing: .4em; padding-left: .4em; }
  }
  @media (prefers-reduced-motion: reduce) {
    .inc *, .inc *::before, .inc *::after { animation: none !important; transition: none !important; }
    .inc-wisp { opacity: .4; }
  }
`;

export function IncludedSection({ ctaHref = "#final-cta", onCtaClick }: { ctaHref?: string; onCtaClick?: () => void }) {
  useIncludedFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section className="inc" aria-labelledby="inc-show-title">
        <style>{css}</style>
        <span className="inc-wisp a" aria-hidden="true" />
        <span className="inc-wisp b" aria-hidden="true" />
        <span className="inc-wisp c" aria-hidden="true" />

        <div className="inc-in">
          {/* Mở đầu: tiêu đề + ảnh bộ sản phẩm */}
          <div className="inc-show">
            <motion.h2 className="inc-show-h" id="inc-show-title" {...reveal(0)}>
              Bộ Công Cụ<strong>BEYOND FEAR™</strong>
            </motion.h2>
            <motion.div {...reveal(0.3, 12)}>
              <motion.div className="inc-ribbon" whileHover={{ scale: 1.03 }}><i>✦</i> TRỌN BỘ 7 CÔNG CỤ THỰC HÀNH <i>✦</i></motion.div>
            </motion.div>
            <motion.div
              className="inc-art"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
              whileHover={{ scale: 1.012 }}
            >
              <span className="inc-halo" aria-hidden="true" />
              {[{ left: "9%", top: "30%" }, { left: "90%", top: "18%" }, { left: "84%", top: "80%" }, { left: "20%", top: "86%" }, { left: "62%", top: "10%" }, { left: "47%", top: "60%" }].map((pos, i) => (
                <span key={i} className="inc-spark" aria-hidden="true" style={{ ...pos, ["--i" as string]: i }} />
              ))}
              <span className="inc-scan" aria-hidden="true" />
              <img src={bundleImage} alt="Minh họa bộ sản phẩm Beyond Fear™: máy tính, sổ thực hành, audio và các thẻ công cụ." width={1672} height={941} loading="lazy" decoding="async" data-testid="img-included-bundle" />
            </motion.div>
          </div>

          {/* Headline hiện trước, chữ nhỏ phía trên theo sau */}
          <motion.p className="inc-eyebrow" {...reveal(0.5, 8)}>BEYOND FEAR™</motion.p>
          <motion.h2 className="inc-h" id="inc-title" {...reveal(0.1)}>
            <span className="inc-cream">Những gì bạn</span> <span className="inc-gold shimmer">nhận được</span>
          </motion.h2>

          <div className="inc-cols">
            <div>
              <motion.h3 className="inc-coltitle" {...reveal(0.35, 12)}>Chương trình chính</motion.h3>
              <ul className="inc-list">
                {core.map(({ Icon, title, desc }, i) => (
                  <motion.li key={title} className="inc-card" data-testid={`included-core-${i}`} {...slide(-34, 0.4 + i * 0.14)} whileHover={{ x: 4 }}>
                    <span className="inc-ico" style={{ ["--i" as string]: i }}><Icon strokeWidth={1.4} aria-hidden="true" /></span>
                    <span className="inc-div" aria-hidden="true" />
                    <div><h3>{title}</h3><p>{desc}</p></div>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <motion.h3 className="inc-coltitle" {...reveal(0.45, 12)}>Quà tặng đi kèm</motion.h3>
              <ul className="inc-list">
                {gifts.map(({ Icon, title }, i) => (
                  <motion.li key={title} className="inc-card gift" data-testid={`included-gift-${i}`} {...slide(34, 0.5 + i * 0.14)} whileHover={{ x: -4 }}>
                    <span className="inc-ico" style={{ ["--i" as string]: i + 2 }}><Icon strokeWidth={1.4} aria-hidden="true" /></span>
                    <span className="inc-div" aria-hidden="true" />
                    <div><h3>{title}</h3></div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="inc-cta">
            <motion.h2 {...reveal(0)}>
              <span className="block"><span className="inc-cream">Sẵn sàng bắt đầu hành trình</span></span>
              <span className="block"><span className="inc-gold shimmer">7 ngày</span> <span className="inc-cream">của bạn?</span></span>
            </motion.h2>
            <motion.p className="inc-refund" {...reveal(0.25, 12)}>Hoàn tiền 100% nếu không phù hợp.</motion.p>
            <motion.div {...reveal(0.45, 22)}>
              <motion.a
                className="inc-btn"
                href={ctaHref}
                onClick={onCtaClick}
                data-testid="button-included-cta"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>ĐĂNG KÝ NGAY — 444.000đ</span>
                <ArrowRight strokeWidth={2.4} aria-hidden="true" />
              </motion.a>
            </motion.div>
          </div>

          <ul className="inc-ben" aria-label="Quyền lợi học viên">
            {benefits.map(({ Icon, title, desc }, i) => (
              <motion.li key={title} {...reveal(i * 0.12, 16)} whileHover={{ y: -3 }}>
                <span className="ic" style={{ ["--i" as string]: i }}><Icon strokeWidth={1.3} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <span className="d">{desc}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
