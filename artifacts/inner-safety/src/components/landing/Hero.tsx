import { useEffect, type SVGProps } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Play } from 'lucide-react';
import cosmicTreeBg from '@assets/cay_hoang_hon.jpg';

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

const GOLD = '#F8CF75';
const PURPLE = '#B98AF5';
const INK = '#0D0916';
const SERIF = "'Source Serif 4', 'Source Serif 4 Variable', serif";
const SANS = "'Be Vietnam Pro', sans-serif";
const BUTTON_BG = 'linear-gradient(90deg, #FBD070 0%, #E7A5A8 55%, #B07CF0 100%)';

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

const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function LotusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M24 8c-5 5-7 10-7 15s2 9 7 13c5-4 7-8 7-13s-2-10-7-15Z" />
      <path d="M17 18c-3-2-6-3-9-3 0 11 6 20 16 21" />
      <path d="M31 18c3-2 6-3 9-3 0 11-6 20-16 21" />
      <path d="M10 27c-2 0-4 0-6 1 3 7 10 11 20 9 10 2 17-2 20-9-2-1-4-1-6-1" />
    </svg>
  );
}

function SummitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 40 19 18l8 11 5-6 12 17H4Z" />
      <path d="M19 18V6l10 4-10 4" />
    </svg>
  );
}

const pillars = [
  { icon: Layers, label: 'Nhận diện khuôn mẫu cũ' },
  { icon: LotusIcon, label: 'Xây dựng sự vững vàng' },
  { icon: SummitIcon, label: 'Hành động dù còn sợ' },
];

const facts = ['Học theo nhịp độ riêng', 'Truy cập trọn đời', 'Không cần kinh nghiệm'];

export function Hero() {
  useHeroFonts();

  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    // overflow-clip (thay cho overflow-hidden) để thanh menu sticky hoạt động
    <section className="relative flex flex-col overflow-clip lg:min-h-[100svh]" style={{ backgroundColor: INK }}>
      {/* ── CÂY NỀN: phóng to và tan dần vào nền ── */}
      {/* Chỉnh nhanh: --tree-scale càng lớn thì cây càng to */}
      <style>{`
        .hero-tree {
          position: absolute; left: 0; right: 0; top: 0; height: 460px;
          overflow: hidden; pointer-events: none;
          mix-blend-mode: lighten; /* viền đen trong ảnh hòa vào màu nền */
          -webkit-mask-image: linear-gradient(180deg, #000 50%, transparent 100%);
          mask-image: linear-gradient(180deg, #000 50%, transparent 100%);
        }
        .hero-tree img { width: 100%; height: 100%; object-fit: cover; object-position: 76% center; }
        @media (min-width: 1024px) {
          .hero-tree {
            --tree-scale: 1.15;
            top: 52px; left: 28%; height: calc(100% - 52px);
            -webkit-mask-image: radial-gradient(ellipse 46% 56% at 61% 46%, #000 48%, rgba(0,0,0,0.5) 70%, transparent 96%);
            mask-image: radial-gradient(ellipse 46% 56% at 61% 46%, #000 48%, rgba(0,0,0,0.5) 70%, transparent 96%);
          }
          .hero-tree img {
            object-position: right top;
            transform: scale(var(--tree-scale));
            transform-origin: right top;
          }
        }
      `}</style>
      <div className="hero-tree" aria-hidden="true">
        <img src={cosmicTreeBg} alt="" />
      </div>

      {/* Thanh menu */}
      <nav
        className="sticky top-0 z-30 px-4 sm:px-10 lg:px-12 py-3"
        style={{
          backgroundColor: 'rgba(13,9,22,0.72)',
          borderBottom: '1px solid rgba(185,138,245,0.18)',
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
                className="h-px w-24 lg:w-48"
                style={{ background: `linear-gradient(90deg, ${PURPLE}, ${GOLD}, transparent)` }}
              />
            </motion.div>

            {/* Tiêu đề */}
            <motion.h1
              variants={fadeInUp}
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                fontSize: 'clamp(2.25rem, min(5.4vw, 10.5vh), 5.5rem)',
                lineHeight: 1.14,
                letterSpacing: '-0.015em',
              }}
            >
              <span className="block lg:whitespace-nowrap">
                <span style={gradientText('linear-gradient(180deg, #E9D8FF 0%, #A97BEA 100%)')}>7 ngày</span>{' '}
                <span style={gradientText('linear-gradient(180deg, #FFF4DA 0%, #F6CB78 100%)')}>bước ra khỏi</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span style={gradientText('linear-gradient(180deg, #FFE9B5 0%, #F2B84E 100%)')}>vòng lặp sinh tồn</span>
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
              className="italic text-white/85 max-w-[700px] mt-[clamp(1.25rem,3vh,2rem)]"
              style={{ fontFamily: SERIF, fontSize: 'clamp(1.05rem, min(1.8vw, 3.2vh), 1.65rem)', lineHeight: 1.45 }}
            >
              Thoát khỏi những khuôn mẫu cũ, xây lại sự vững vàng{' '}
              <br className="hidden lg:block" />
              bên trong và bắt đầu sống theo lựa chọn thật sự của bạn.
            </motion.p>

            {/* Nút đăng ký + giá */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mt-[clamp(1.5rem,4vh,2.5rem)]"
              style={{ fontFamily: SANS }}
            >
              <button
                onClick={scrollToCTA}
                className="group inline-flex items-center justify-center gap-3 rounded-full px-12 py-4 text-base sm:text-lg font-bold transition-transform hover:scale-[1.03]"
                style={{ background: BUTTON_BG, color: INK, boxShadow: '0 8px 30px rgba(185,138,245,0.25)' }}
                data-testid="button-hero-cta"
              >
                Đăng ký ngay
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <span aria-hidden="true" className="hidden sm:block w-px h-12 bg-white/20" />
              <span className="flex items-baseline justify-center gap-4">
                <span className="text-3xl sm:text-4xl font-bold" style={{ color: '#FFE0A0' }}>444.000đ</span>
                <span className="text-base sm:text-lg text-white/40 line-through">1.480.000đ</span>
              </span>
            </motion.div>

            {/* Thông tin nhanh */}
            <motion.ul
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 mt-[clamp(1rem,2.6vh,1.75rem)] text-sm text-white/70"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {facts.map((fact, i) => (
                <li key={fact} className="flex items-center gap-2.5">
                  {i === 0 ? (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true" className="hidden sm:inline mr-2.5">•</span>
                  )}
                  {fact}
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
            className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-7"
          >
            {pillars.map(({ icon: Icon, label }) => (
              <motion.div
                variants={fadeInUp}
                key={label}
                className="relative flex items-center md:justify-center gap-4 lg:gap-6 rounded-2xl px-5 py-[clamp(1rem,2.8vh,1.75rem)]"
                style={{
                  border: '1px solid rgba(185,138,245,0.38)',
                  background: 'linear-gradient(180deg, rgba(45,27,70,0.45), rgba(22,13,38,0.65))',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Icon className="w-10 h-10 shrink-0" style={{ color: PURPLE }} strokeWidth={1.4} />
                <p className="text-white/95 text-base xl:text-lg leading-snug" style={{ fontFamily: SANS, fontWeight: 500 }}>
                  {label}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px left-1/4 right-1/4 h-px"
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
