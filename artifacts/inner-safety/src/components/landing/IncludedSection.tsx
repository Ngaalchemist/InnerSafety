import React, { useEffect, useRef } from "react";
import { motion, MotionConfig, useInView } from "framer-motion";
import {
  ArrowRight, BookOpen, CalendarDays, Gift, Headphones, Laptop, Layers, RefreshCw, Scale, ShieldCheck, Sprout, Users, Zap,
} from "lucide-react";
// Ảnh bộ sản phẩm: giữ nguyên file cũ beyond-fear-included-bundle.jpg cùng thư mục với file này.
import bundleImage from "./beyond-fear-included-bundle.jpg";

// Cùng hệ font và màu với các section khác: Be Vietnam Pro, vàng #F5C560, nền dùng chung của trang (không tô nền riêng để không lộ đường ngăn giữa các section).
const FONT_ID = "font-beyond-fear-included";
function useIncludedFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap";
    document.head.appendChild(link);
  }, []);
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Nội dung đúng theo poster.
const core = [
  { Icon: CalendarDays, title: "7 Buổi Học & Thực Hành Có Hướng Dẫn", desc: "Hành trình 7 ngày giúp bạn quan sát điều đang diễn ra, hiểu điều phía sau và thực hành cách đáp lại mới." },
  { Icon: BookOpen, title: "Sổ Thực Hành Beyond Fear™", desc: "Bộ câu hỏi và bài tập để nhìn rõ vòng lặp và đưa những gì bạn nhận ra vào đời sống." },
  { Icon: Users, title: "Cộng Đồng Học Viên", desc: "Không gian riêng để chia sẻ, trao đổi và đồng hành cùng nhau." },
  { Icon: Sprout, title: "21 Ngày Tiếp Tục Beyond Fear™", desc: "Các bài thực hành ngắn giúp bạn củng cố và biến kiến thức thành thói quen và duy trì tần số." },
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
  { Icon: Users, title: "Cộng đồng riêng", desc: "truy cập bất cứ lúc nào" },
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


// Toạ độ trên poster 1672x941.
const W = 1672;
const H = 941;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;
const pw = (w: number) => `${(w / W) * 100}%`;
const ph = (h: number) => `${(h / H) * 100}%`;
const centerAt = (x: number, y: number) => ({ left: px(x), top: py(y), transform: "translate(-50%,-50%)" } as const);
const itemV = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: (d: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" }, transition: { duration: 1.0, delay: d, ease: EASE } }),
};
// Lớp ngoài chỉ định vị, lớp trong chạy chuyển động để framer không ghi đè translate.
function PAt({ pos, custom, className, as = "div", children }: { pos: React.CSSProperties; custom: number; className?: string; as?: "div" | "p" | "span"; children: React.ReactNode }) {
  const M = motion[as] as typeof motion.div;
  return (
    <div className="abs" style={pos}>
      <M variants={itemV} custom={custom} className={className} style={{ margin: 0 }}>{children}</M>
    </div>
  );
}
// Điểm phát sáng [x, y, rộng, cao]: sổ trái, bìa 21 ngày, hộp 5 phút, điện thoại, tai nghe, hai cuốn bên phải, phiếu thực hành, tablet
const GLOWS: [number, number, number, number][] = [
  [330, 590, 260, 200], [520, 600, 200, 160], [430, 690, 260, 180], [700, 700, 200, 240], [840, 690, 170, 150], [1090, 700, 280, 260], [1290, 690, 260, 260], [1050, 850, 280, 120],
];
const THUMBS = [642, 708, 773, 838, 902, 967, 1030];
// Bụi vàng: [x, y (px poster), trễ, thời lượng, trôi ngang (cqw)]
const DUST: [number, number, number, number, number][] = [
  [330, 640, 0, 7, .8], [520, 650, 2.2, 7.6, -.7], [700, 760, 1.1, 6.8, .6], [860, 740, 3.4, 7.2, -.5], [1050, 760, 0.6, 7.4, .7], [1250, 750, 2.8, 6.6, -.8], [1400, 560, 4.0, 7.8, .5], [200, 560, 3.1, 7.2, .7],
];
// Hạt lấp lánh: [x, y, trễ]
const TWK: [number, number, number][] = [
  [930, 340, 0], [985, 360, .8], [905, 395, 1.6], [850, 330, 2.4], [1200, 330, 1.2], [260, 330, 2.0], [1500, 420, .4], [120, 480, 3.0], [1570, 260, 1.9],
];

const css = `
  .inc { position: relative; isolation: isolate; overflow: hidden; color: #fff8ed; font-family: 'Be Vietnam Pro', system-ui, sans-serif; padding: clamp(96px, 10vw, 170px) 0 clamp(88px, 9vw, 150px); }
  .inc *, .inc *::before, .inc *::after { box-sizing: border-box; }
  .inc-in { position: relative; z-index: 1; width: min(100% - 48px, 1120px); margin-inline: auto; }

  /* Khói tím trôi chậm phía sau, trong suốt để hoà với nền chung */
  .inc-bgfx { position: absolute; inset: 0; z-index: 0; pointer-events: none; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 24%, #000 76%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 24%, #000 76%, transparent 100%); }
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


  /* ── Phần mở đầu: headline + poster bộ công cụ (ảnh đã xoá chữ, chữ thật đặt lên) ──
     Tràn rộng hơn khung nội dung để ảnh to và rõ như poster, kích thước chữ theo cqw của khung ảnh. */
  .inc-show { position: relative; width: 100vw; max-width: 1672px; margin: 0 0 clamp(56px, 8vw, 104px) 50%; transform: translateX(-50%); }
  .inc-poster { position: relative; width: 100%; aspect-ratio: 1672 / 941; container-type: inline-size; }
  .inc-poster .abs { position: absolute; white-space: nowrap; text-align: center; pointer-events: none; }
  .inc-poster img.inc-bg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; pointer-events: none;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%), linear-gradient(180deg, transparent 0, #000 8%, #000 90%, transparent 100%);
    -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%), linear-gradient(180deg, transparent 0, #000 8%, #000 90%, transparent 100%); mask-composite: intersect; }
  .inc-p-eye { font-size: 1.12cqw; font-weight: 500 !important; letter-spacing: .45em; padding-left: .45em; color: rgba(245,197,96,.95); }
  .inc-p-h { font-size: 2.72cqw; line-height: 1.2; font-weight: 700 !important; letter-spacing: -.003em; }
  .inc-p-sub { font-family: 'Source Serif 4', Georgia, serif; font-size: 1.43cqw; line-height: 1.4; font-style: italic; font-weight: 400; color: #F6E9D2; text-shadow: 0 0 18px rgba(245,197,96,.22); }

  /* Lớp sáng sống động: chỉ là ánh sáng phủ lên ảnh, bắt đầu sau khi ảnh đã hiện */
  .inc-poster .fx { position: absolute; pointer-events: none; opacity: 0; mix-blend-mode: screen; }
  .inc-live .fx { animation-iteration-count: infinite; animation-timing-function: ease-in-out; animation-fill-mode: both; }
  .inc-live .fx-ray { animation-name: inc-ray; animation-duration: 7s; animation-direction: alternate; animation-delay: calc(2s + var(--i) * 1.3s); }
  @keyframes inc-ray { from { opacity: .15; transform: rotate(var(--r)) scale(.96); } to { opacity: .9; transform: rotate(var(--r)) scale(1.06); } }
  .inc-live .fx-glow { animation-name: inc-breathe; animation-duration: 4.6s; animation-direction: alternate; animation-delay: calc(2s + var(--i) * .8s); }
  @keyframes inc-breathe { from { opacity: .2; transform: scale(.88); } to { opacity: 1; transform: scale(1.1); } }
  .inc-live .fx-brain { animation-name: inc-brain; animation-duration: 3.2s; animation-direction: alternate; animation-delay: 2s; }
  @keyframes inc-brain { from { opacity: .25; transform: scale(.92); } to { opacity: 1; transform: scale(1.12); } }
  .inc-live .fx-dust { width: .4cqw; height: .4cqw; border-radius: 9999px; background: #FFE6A8; box-shadow: 0 0 .7cqw .15cqw rgba(255,214,130,.85); mix-blend-mode: normal;
    animation-name: inc-rise; animation-duration: var(--dur); animation-delay: calc(2.4s + var(--d)); animation-timing-function: ease-out; }
  @keyframes inc-rise { 0% { opacity: 0; transform: translate(0,0) scale(.6); } 15% { opacity: .95; } 100% { opacity: 0; transform: translate(var(--dx), -7cqw) scale(1); } }
  .inc-live .fx-twk { width: .32cqw; height: .32cqw; border-radius: 9999px; background: #FFE9B8; box-shadow: 0 0 .55cqw .12cqw rgba(255,214,130,.8); mix-blend-mode: normal;
    animation-name: inc-twk; animation-duration: 3.4s; animation-delay: calc(2s + var(--d)); }
  @keyframes inc-twk { 0%, 100% { opacity: 0; transform: scale(.5); } 50% { opacity: 1; transform: scale(1.4); } }
  /* Ánh sáng lướt qua màn hình laptop và tablet */
  .inc-poster .fx-scan { overflow: hidden; border-radius: .6cqw; opacity: 1; mix-blend-mode: normal; }
  .inc-poster .fx-scan::after { content: ""; position: absolute; top: 0; bottom: 0; width: 24%; left: -30%; background: linear-gradient(100deg, transparent, rgba(255,205,140,.2), transparent); transform: skewX(-14deg); }
  .inc-live .fx-scan::after { animation: inc-scan 7.5s ease-in-out calc(2.5s + var(--d)) infinite; }
  @keyframes inc-scan { 0% { left: -30%; } 38%, 100% { left: 125%; } }
  /* Viền sáng chạy lần lượt qua 7 bài học 01 → 07 trên màn hình laptop */
  .inc-live .fx-thumb { border: 1px solid rgba(255,225,160,0); border-radius: .35cqw; mix-blend-mode: normal; animation-name: inc-thumb; animation-duration: 8.4s; animation-delay: calc(3s + var(--i) * 1.2s); animation-timing-function: ease-out; }
  @keyframes inc-thumb { 0% { opacity: 0; box-shadow: 0 0 0 rgba(245,197,96,0); border-color: rgba(255,225,160,0); } 4% { opacity: 1; box-shadow: 0 0 1.3cqw rgba(245,197,96,.7), inset 0 0 .9cqw rgba(245,197,96,.3); border-color: rgba(255,225,160,.95); } 12% { opacity: 0; } 100% { opacity: 0; } }
  /* Đèn rọi theo con trỏ */
  .inc-poster .inc-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .6s ease; mix-blend-mode: screen;
    background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,190,100,.16), rgba(160,90,210,.06) 14cqw, transparent 26cqw); }
  .inc-poster:hover .inc-spot { opacity: 1; }

  /* Mobile: headline thường + ảnh cắt bỏ phần trống phía trên */
  .inc-show-m { display: none; text-align: center; }
  .inc-show-m h2 { margin: 14px 0 0; font-size: clamp(25px, 6.6vw, 40px); line-height: 1.22; font-weight: 700; text-wrap: balance; }
  .inc-show-m p.sub { margin: 16px auto 0; max-width: 34em; font-family: 'Source Serif 4', Georgia, serif; font-style: italic; font-size: 16px; line-height: 1.5; color: #F6E9D2; text-wrap: balance; }
  .inc-art-m { position: relative; width: 100%; aspect-ratio: 1672 / 700; margin-top: 12px; overflow: hidden; }
  .inc-art-m img { position: absolute; left: 0; top: -34.2%; width: 100%; height: 134.2%; object-fit: cover;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 12%, #000 88%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 12%, #000 88%, transparent 100%); }
  @media (max-width: 900px) { .inc-show { display: none; } .inc-show-m { display: block; margin-bottom: 52px; } }
  @media (prefers-reduced-motion: reduce) { .inc-poster .fx, .inc-poster .inc-spot { display: none !important; } }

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
    .inc { padding: 72px 0 72px; }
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
  const posterRef = useRef<HTMLDivElement>(null);
  const live = useInView(posterRef, { once: true, amount: 0.3 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = posterRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <MotionConfig reducedMotion="user">
      <section className="inc" aria-labelledby="inc-show-title">
        <style>{css}</style>
        {/* Khói tím nằm trong một lớp có mặt nạ mờ dần ở mép trên và dưới, để không bị cắt cứng ở ranh giới section */}
        <div className="inc-bgfx" aria-hidden="true">
          <span className="inc-wisp a" />
          <span className="inc-wisp b" />
          <span className="inc-wisp c" />
        </div>

        <div className="inc-in">
          {/* Mở đầu: headline hiện TRƯỚC, rồi poster bộ công cụ sáng dần lên */}
          <div className="inc-show" aria-labelledby="inc-show-title" role="group">
            <motion.div
              ref={posterRef}
              onMouseMove={onMove}
              className={`inc-poster${live ? " inc-live" : ""}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ hidden: {}, show: {} }}
            >
              <motion.div
                className="abs"
                style={{ inset: 0 }}
                variants={{ hidden: { opacity: 0, scale: 1.035, filter: "brightness(.55)" }, show: { opacity: 1, scale: 1, filter: "brightness(1)", transition: { duration: 2.2, delay: 1.1, ease: "easeOut" } } }}
              >
                <img className="inc-bg" src={bundleImage} alt="Bộ công cụ Beyond Fear™: máy tính bài học, sổ thực hành, audio, bộ thẻ và các công cụ ra quyết định." width={1672} height={941} decoding="async" data-testid="img-included-bundle" />
              </motion.div>

              <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <span className="inc-spot" />
                {/* tia sáng thở ở hai góc trên */}
                <span className="fx fx-ray" style={{ ["--i" as string]: 0, ["--r" as string]: "-24deg", left: px(40), top: py(90), width: pw(420), height: ph(170), background: "radial-gradient(closest-side, rgba(255,160,90,.32), transparent)", filter: "blur(14px)" }} />
                <span className="fx fx-ray" style={{ ["--i" as string]: 1, ["--r" as string]: "28deg", left: px(1250), top: py(60), width: pw(420), height: ph(180), background: "radial-gradient(closest-side, rgba(255,160,90,.26), transparent)", filter: "blur(14px)" }} />
                {/* ánh đèn vàng quanh các món */}
                {GLOWS.map(([x, y, w, h], i) => (
                  <span key={i} className="fx fx-glow" style={{ ["--i" as string]: i, left: px(x - w / 2), top: py(y - h / 2), width: pw(w), height: ph(h), background: "radial-gradient(closest-side, rgba(255,190,100,.5), rgba(255,150,70,.14) 62%, transparent)", filter: "blur(8px)" }} />
                ))}
                {/* bộ não phát sáng */}
                <span className="fx fx-brain" style={{ left: px(930 - 130), top: py(370 - 100), width: pw(260), height: ph(200), background: "radial-gradient(closest-side, rgba(255,175,90,.55), rgba(255,140,60,.15) 60%, transparent)", filter: "blur(10px)" }} />
                {/* nút play và nút pause */}
                <span className="fx fx-glow" style={{ ["--i" as string]: 7, left: px(632 - 22), top: py(423 - 22), width: pw(44), height: ph(44), background: "radial-gradient(closest-side, rgba(255,210,140,.7), transparent)", filter: "blur(4px)" }} />
                <span className="fx fx-glow" style={{ ["--i" as string]: 8, left: px(714 - 28), top: py(766 - 28), width: pw(56), height: ph(56), background: "radial-gradient(closest-side, rgba(255,205,130,.75), transparent)", filter: "blur(5px)" }} />
                {/* ánh sáng lướt qua màn hình laptop và tablet */}
                <span className="fx fx-scan" style={{ ["--d" as string]: "0s", left: px(592), top: py(278), width: pw(478), height: ph(262) }} />
                <span className="fx fx-scan" style={{ ["--d" as string]: "2.2s", left: px(1130), top: py(318), width: pw(300), height: ph(200) }} />
                {/* 7 bài học sáng lần lượt */}
                {THUMBS.map((x, i) => (
                  <span key={i} className="fx fx-thumb" style={{ ["--i" as string]: i, left: px(x - 31), top: py(449), width: pw(62), height: ph(72) }} />
                ))}
                {DUST.map(([x, y, d, dur, dx], k) => (
                  <span key={k} className="fx fx-dust" style={{ ["--d" as string]: `${d}s`, ["--dur" as string]: `${dur}s`, ["--dx" as string]: `${dx}cqw`, left: px(x), top: py(y) }} />
                ))}
                {TWK.map(([x, y, d], k) => (
                  <span key={k} className="fx fx-twk" style={{ ["--d" as string]: `${d}s`, left: px(x), top: py(y) }} />
                ))}
              </div>

              {/* Chữ: headline đầu tiên, rồi chữ nhỏ, rồi câu mô tả */}
              <h2 id="inc-show-title" aria-label="7 ngày bước ra khỏi vùng an toàn. Bộ công cụ để tiếp tục bước tới.">
                <PAt pos={centerAt(836, 108)} custom={0.1} className="inc-p-h"><span className="inc-cream">7 ngày bước ra khỏi vùng an toàn</span></PAt>
                <PAt pos={centerAt(836, 166)} custom={0.35} className="inc-p-h"><span className="inc-cream">Bộ công cụ để</span> <span className="inc-gold shimmer">tiếp tục bước tới.</span></PAt>
              </h2>
              <PAt as="p" pos={centerAt(836, 48)} custom={0.75} className="inc-p-eye">BEYOND FEAR™</PAt>
              <PAt as="p" pos={centerAt(836, 217)} custom={1.0} className="inc-p-sub">
                Hiểu rõ những khuôn mẫu cũ, xây dựng sự vững vàng bên trong và tiếp tục thực hành trong đời sống thực tế.
              </PAt>
            </motion.div>
          </div>

          {/* Mobile: cùng nội dung, bố cục dọc */}
          <div className="inc-show-m">
            <motion.p className="inc-eyebrow" {...reveal(0.5, 8)}>BEYOND FEAR™</motion.p>
            <motion.h2 {...reveal(0.1)}>
              <span className="inc-cream">7 ngày bước ra khỏi vùng an toàn</span><br />
              <span className="inc-cream">Bộ công cụ để</span> <span className="inc-gold shimmer">tiếp tục bước tới.</span>
            </motion.h2>
            <motion.p className="sub" {...reveal(0.5, 12)}>Hiểu rõ những khuôn mẫu cũ, xây dựng sự vững vàng bên trong và thực hành những lựa chọn mới — ngay cả sau khi khóa học kết thúc.</motion.p>
            <motion.div className="inc-art-m" initial={{ opacity: 0, scale: 1.03 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.6, delay: 0.5, ease: "easeOut" }}>
              <img src={bundleImage} alt="Bộ công cụ Beyond Fear™" width={1672} height={941} loading="lazy" decoding="async" />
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
