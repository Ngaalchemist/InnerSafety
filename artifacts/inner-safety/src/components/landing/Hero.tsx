import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Infinity as InfinityIcon, Laptop, RefreshCw, Rocket, Sprout } from 'lucide-react';
import heroBg from '@assets/chained_brain.jpg';

// Tự nạp Google Fonts (cả hai font đều hỗ trợ đầy đủ dấu tiếng Việt)
const GOOGLE_FONT_ID = 'font-beyond-fear-hero';
function useHeroFonts() {
  useEffect(() => {
    if (document.getElementById(GOOGLE_FONT_ID)) return;
    const link = document.createElement('link');
    link.id = GOOGLE_FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);
}

const GOLD = '#F5C560';
const BORDER = 'rgba(185,138,245,0.35)';
const INK = '#0D0916';
const SANS = "'Be Vietnam Pro', sans-serif";
const BUTTON_BG = 'linear-gradient(180deg, #FFDF8A 0%, #F2B440 100%)';

const fadeInUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

const stagger = { animate: { transition: { staggerChildren: 0.12 } } };

// Chữ chuyển màu. Padding + margin âm để dấu tiếng Việt không bị cắt.
const gradientText = (gradient: string) => ({
  display: 'inline-block',
  background: gradient,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  padding: '0.18em 0.02em',
  margin: '-0.18em -0.02em',
});

const pillars = [
  { icon: Brain, label: ['Hiểu cơ chế sinh tồn'] },
  { icon: RefreshCw, label: ['Thay đổi', 'vòng lặp cũ'] },
  { icon: Rocket, label: ['Lấy lại quyền', 'lựa chọn'] },
];

const facts = [
  { icon: Laptop, label: 'Học theo nhịp độ riêng' },
  { icon: InfinityIcon, label: 'Truy cập trọn đời' },
  { icon: Sprout, label: 'Không cần kinh nghiệm' },
];

// !important để CSS chung của web không ghi đè font serif
const heroCss = `
  .bf-title, .bf-lead { font-family: 'Source Serif 4', 'Source Serif 4 Variable', Georgia, serif !important; }
  .bf-title { font-weight: 600 !important; }
  .bf-bg { position: absolute; left: 0; right: 0; top: 0; height: 400px; overflow: hidden; }
  .bf-bg img { width: 100%; height: 100%; object-fit: cover; object-position: 80% center;
    transform-origin: 50% 50%; will-change: transform; animation: bf-zoom 9s ease-in-out infinite alternate; }
  /* Quầng sáng sau bộ não, chỉ hiện trên desktop */
  .bf-glow { display: none; }
  @keyframes bf-zoom { from { transform: scale(.96); } to { transform: scale(1.14); } }
  @keyframes bf-breathe { from { opacity: .3; transform: scale(.9); } to { opacity: .95; transform: scale(1.22); } }
  @media (prefers-reduced-motion: reduce) { .bf-bg img, .bf-glow { animation: none !important; } }
  /* Ánh sáng quét ngang nút Đăng ký ngay: quét một lần rồi nghỉ, lặp lại thỉnh thoảng */
  .bf-shine { position: relative; overflow: hidden; isolation: isolate; }
  .bf-shine::after { content: ''; position: absolute; top: 0; bottom: 0; left: 0; width: 45%; pointer-events: none;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent);
    transform: translateX(-160%) skewX(-18deg); animation: bf-shine 7s ease-in-out 2.5s infinite; }
  @keyframes bf-shine { 0% { transform: translateX(-160%) skewX(-18deg); } 22%, 100% { transform: translateX(380%) skewX(-18deg); } }
  @media (prefers-reduced-motion: reduce) { .bf-shine::after { animation: none; display: none; } }
  .bf-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 65%, #0D0916 100%); }
  @media (min-width: 1024px) {
    .bf-glow { display: block; position: absolute; right: 16%; top: 25%; width: 28%; height: 50%; pointer-events: none;
      background: radial-gradient(closest-side, rgba(255,170,60,.38), rgba(255,140,40,.12) 55%, transparent 75%);
      mix-blend-mode: screen; animation: bf-breathe 9s ease-in-out infinite alternate; }
    .bf-bg { top: 52px; height: calc(100% - 52px); }
    /* Bộ não nhỏ hơn ~20%: --bf-brain-scale là tỉ lệ so với cũ (1 = như trước, .8 = nhỏ hơn 20%).
       Ảnh co về giữa theo chiều dọc và dịch sang trái (--bf-brain-right) để bộ não vẫn nằm đúng chỗ cũ.
       Mép trên/dưới/phải của ảnh được làm mờ dần để không lộ viền khi ảnh nhỏ lại. */
    .bf-bg { --bf-brain-scale: .8; --bf-brain-right: 14%; }
    .bf-bg img { position: absolute; right: var(--bf-brain-right); top: calc(50% * (1 - var(--bf-brain-scale))); width: auto; max-width: none; height: calc(100% * var(--bf-brain-scale));
      -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 22%, #000 90%, transparent 100%), linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%);
      -webkit-mask-composite: source-in;
      mask-image: linear-gradient(90deg, transparent 0, #000 22%, #000 90%, transparent 100%), linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%);
      mask-composite: intersect; }
    .bf-bg::after { background: linear-gradient(180deg, transparent 85%, #0D0916 100%); }
  }
`;

export function Hero() {
  useHeroFonts();

  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    // overflow-clip (thay cho overflow-hidden) để thanh menu sticky hoạt động
    <section className="relative flex flex-col overflow-clip lg:min-h-[100svh]" style={{ backgroundColor: INK }}>
      {/* Ảnh nền */}
      <style>{heroCss}</style>
      <div className="bf-bg" aria-hidden="true">
        <img src={heroBg} alt="" />
        <div className="bf-glow" />
      </div>

      {/* Thanh menu */}
      <nav
        className="sticky top-0 z-30 px-4 sm:px-10 lg:px-12 py-3"
        style={{
          backgroundColor: 'rgba(13,9,22,0.72)',
          borderBottom: '1px solid rgba(245,197,96,0.35)',
          backdropFilter: 'blur(8px)',
          fontFamily: SANS,
        }}
      >
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-3">
          <span className="flex items-center gap-3 min-w-0 text-xs sm:text-sm uppercase tracking-[0.16em] whitespace-nowrap">
            <span className="font-bold shrink-0" style={{ color: GOLD }}>Beyond Fear</span>
            <span className="hidden md:inline text-white/60">|</span>
            <span className="hidden md:inline text-white/90 truncate">7 ngày bước ra khỏi vòng lặp sinh tồn</span>
          </span>
          <button
            onClick={scrollToCTA}
            className="shrink-0 inline-flex items-center gap-2 rounded-full px-5 sm:px-7 py-2 text-xs font-bold transition-transform hover:scale-105"
            style={{ background: BUTTON_BG, color: INK }}
            data-testid="button-nav-cta"
          >
            ĐĂNG KÝ NGAY
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col px-5 sm:px-10 lg:px-12 pt-[300px] pb-10 lg:pt-0 lg:pb-8">
        <div className="w-full max-w-[1320px] mx-auto flex-1 flex flex-col gap-10 lg:gap-6">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="flex-1 flex flex-col justify-center lg:py-6"
          >
            {/* Tên thương hiệu */}
            <motion.div variants={fadeInUp} className="flex items-center gap-6 mb-[clamp(1rem,2.6vh,1.75rem)]">
              <span
                className="font-semibold uppercase text-sm sm:text-lg tracking-[0.38em]"
                style={{ color: GOLD, fontFamily: SANS }}
              >
                Beyond Fear™
              </span>
              <span
                aria-hidden="true"
                className="h-px w-24 lg:w-60"
                style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }}
              />
            </motion.div>

            {/* Tiêu đề */}
            <motion.h1
              variants={fadeInUp}
              className="bf-title"
              style={{
                fontSize: 'clamp(2.25rem, min(5.4vw, 10.5vh), 5.5rem)',
                lineHeight: 1.14,
                letterSpacing: '-0.015em',
              }}
            >
              <span className="block lg:whitespace-nowrap">
                <span style={gradientText('linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%)')}>7 ngày bước ra khỏi</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span style={gradientText('linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%)')}>vòng lặp sinh tồn</span>
              </span>
            </motion.h1>

            {/* Vệt sáng */}
            <motion.div
              variants={fadeInUp}
              aria-hidden="true"
              className="h-px w-full max-w-[640px] mt-3"
              style={{
                background: `linear-gradient(90deg, transparent, ${GOLD} 48%, transparent)`,
                boxShadow: '0 0 14px 1px rgba(248,207,117,0.45)',
              }}
            />

            {/* Mô tả ngắn */}
            <motion.p
              variants={fadeInUp}
              className="bf-lead italic text-white/85 max-w-[700px] mt-[clamp(1.25rem,3vh,2rem)]"
              style={{ fontSize: 'clamp(1.05rem, min(1.8vw, 3.2vh), 1.65rem)', lineHeight: 1.45 }}
            >
              Nhận diện những khuôn mẫu đang âm thầm giữ bạn lại, xây dựng sự vững vàng bên trong và học cách lựa chọn cuộc sống của chính mình. {' '}
              
            </motion.p>

            {/* Nút đăng ký + giá */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mt-[clamp(1.5rem,4vh,2.5rem)]"
              style={{ fontFamily: SANS }}
            >
              <button
                onClick={scrollToCTA}
                className="bf-shine group inline-flex items-center justify-center gap-3 rounded-full px-12 py-4 text-base sm:text-lg font-bold transition-transform hover:scale-[1.03]"
                style={{ background: BUTTON_BG, color: INK, boxShadow: '0 0 28px rgba(245,197,96,0.4)' }}
                data-testid="button-hero-cta"
              >
                Đăng ký ngay
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <span aria-hidden="true" className="hidden sm:block w-px h-12" style={{ backgroundColor: BORDER }} />
              <span className="flex items-baseline justify-center gap-4">
                <span className="text-3xl sm:text-4xl font-bold" style={{ color: '#FFFFFF' }}>444.000đ</span>
                <span className="text-base sm:text-lg text-white/40 line-through">1.480.000đ</span>
              </span>
            </motion.div>

            {/* Thông tin nhanh */}
            <motion.ul
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 mt-[clamp(1rem,2.6vh,1.75rem)] text-sm text-white/70"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 shrink-0" style={{ color: GOLD }} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* 3 thẻ giá trị */}
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-5 w-full"
          >
            {pillars.map(({ icon: Icon, label }) => (
              <motion.div
                variants={fadeInUp}
                key={label.join(' ')}
                className="relative flex items-center md:justify-center gap-4 lg:gap-6 rounded-2xl px-5 py-[clamp(1rem,2.8vh,1.75rem)]"
                style={{
                  border: `1px solid ${BORDER}`,
                  background: 'linear-gradient(180deg, rgba(45,27,70,0.55), rgba(22,13,38,0.7))',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Icon className="w-10 h-10 lg:w-12 lg:h-12 shrink-0" style={{ color: GOLD }} strokeWidth={1.4} />
                <p className="text-white text-base xl:text-lg leading-snug" style={{ fontFamily: SANS, fontWeight: 600 }}>
                  {label[0]}
                  {label[1] && (
                    <>
                      {' '}
                      <br className="hidden md:block" />
                      {label[1]}
                    </>
                  )}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-1/4 right-1/4 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
