import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { Leaf, Split } from 'lucide-react';
// Ảnh 2 cái cây (đã gộp chung một ảnh). Nếu bạn có ảnh gốc, đổi đúng dòng này.
import treesImg from '@assets/root_cause_trees.jpg';

const FONT_ID = 'font-beyond-fear-hero';
function useSectionFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&display=swap';
    document.head.appendChild(link);
  }, []);
}

const INK = '#0D0916';
const GOLD = '#F5C560';

const css = `
  .rc-section {
    background:
      radial-gradient(45% 40% at 85% 5%, rgba(110,50,160,.3), transparent 70%),
      ${INK};
  }
  .rc-section, .rc-section p { font-family: 'Be Vietnam Pro', sans-serif; }
  .rc-section h2 { font-family: 'Be Vietnam Pro', sans-serif !important; font-weight: 700 !important; letter-spacing: -0.01em; }
  .rc-wrap { container-type: inline-size; }
  .rc-body { font-size: 16px; }
  @media (min-width: 1024px) { .rc-body { font-size: calc(100cqw / 70.8); } }
  .rc-cream, .rc-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 0.12em 0.04em;
  }
  .rc-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .rc-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  .rc-img { position: relative; }
  /* Quầng vàng thở nhẹ phía sau cây "Rễ An Toàn" (nửa phải ảnh) */
  .rc-aura {
    position: absolute; right: 6%; top: 8%; width: 46%; height: 62%; pointer-events: none;
    background: radial-gradient(closest-side, rgba(245,197,96,.30), rgba(245,197,96,.08) 55%, transparent 75%);
    filter: blur(8px); opacity: .55; animation: rc-breathe 8s ease-in-out infinite alternate;
  }
  @keyframes rc-breathe { from { opacity: .35; transform: scale(.96); } to { opacity: .85; transform: scale(1.05); } }
  /* Icon "Rễ An Toàn" sáng lên một lần khi nhãn hiện */
  .rc-icon-on { animation: rc-icon 1.6s ease-out 1 both; }
  @keyframes rc-icon {
    0% { filter: drop-shadow(0 0 0 rgba(245,197,96,0)); }
    45% { filter: drop-shadow(0 0 10px rgba(245,197,96,.9)); }
    100% { filter: drop-shadow(0 0 4px rgba(245,197,96,.35)); }
  }
  @media (prefers-reduced-motion: reduce) { .rc-aura { animation: none; opacity: .5; } .rc-icon-on { animation: none; } }
  .rc-img img {
    display: block; width: 100%; height: auto;
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 96%, transparent 100%), linear-gradient(180deg, transparent 0%, #000 10%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 96%, transparent 100%), linear-gradient(180deg, transparent 0%, #000 10%, #000 70%, transparent 100%);
    -webkit-mask-composite: source-in; mask-composite: intersect;
  }
`;

const EASE = [0.22, 1, 0.36, 1] as const;

function useMotionKit(reduce: boolean) {
  const group = (delay = 0, stagger = 0.14) => ({
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount: 0.2 },
    variants: {
      hidden: {},
      show: { transition: { delayChildren: reduce ? 0 : delay, staggerChildren: reduce ? 0 : stagger } },
    },
  });
  const fadeUp = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.01 : 0.75, ease: EASE } },
  };
  const rule = {
    hidden: { scaleX: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    show: { scaleX: 1, opacity: 1, transition: { duration: reduce ? 0.01 : 0.9, ease: EASE } },
  };
  return { group, fadeUp, rule };
}

export function RootCauseSection() {
  useSectionFonts();
  const reduce = !!useReducedMotion();
  const { group, fadeUp, rule } = useMotionKit(reduce);

  return (
    <section className="rc-section relative overflow-hidden px-5 py-14 text-[#F6EFE6] sm:px-10 lg:px-12 lg:py-16">
      <style>{css}</style>

      <div className="rc-wrap mx-auto max-w-[1274px]">
        <div className="rc-body">
          <div className="grid items-start gap-10 lg:grid-cols-[44fr_56fr] lg:gap-0">
            {/* ── Cột chữ ── */}
            <motion.div {...group(0, 0.16)} className="lg:pt-[1.2em] lg:pr-[1.5em]">
              <motion.div variants={fadeUp} className="flex items-center gap-[1.4em]">
                <p className="text-[0.82em] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
                  Gốc rễ của vòng lặp sinh tồn
                </p>
                <motion.span variants={rule} aria-hidden="true" className="hidden h-px flex-1 origin-left lg:block" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
              </motion.div>

              <motion.h2 variants={fadeUp} className="mt-[1.1em] text-[1.9em] font-bold leading-[1.2] tracking-[-0.01em] lg:text-[2.7em] lg:leading-[1.18]">
                <span className="rc-cream">Vì sao chúng ta cứ quay về </span>
                <span className="rc-cream">những </span>
                <span className="rc-gold">khuôn mẫu cũ?</span>
              </motion.h2>
              <motion.div variants={rule} aria-hidden="true" className="mt-[1.1em] h-px w-[3em] origin-left" style={{ background: GOLD }} />

              <motion.p variants={fadeUp} className="mt-[1.4em] leading-[1.65] text-white/85 [text-wrap:pretty]">
                Khi một tình huống tạo cảm giác bất an, chúng ta có thể quay về những cách phản ứng quen thuộc: né tránh, kiểm soát, làm hài lòng hoặc thu mình.
              </motion.p>
              <motion.p variants={fadeUp} className="mt-[0.9em] leading-[1.65] text-white/85 [text-wrap:pretty]">
                Nếu phản ứng ấy mang lại cảm giác nhẹ nhõm tạm thời, nó có thể tiếp tục được củng cố và trở thành một khuôn mẫu khó thay đổi.
              </motion.p>

              <motion.p variants={fadeUp} className="mt-[1.2em] text-[1.55em] font-medium italic leading-[1.4]" style={{ color: '#F3CB8E' }}>
                Điều từng bảo vệ bạn trong quá khứ có thể đang giới hạn những lựa chọn của bạn hôm nay.
              </motion.p>
            </motion.div>

            {/* ── Cột ảnh + hai nhãn ── */}
            <motion.div {...group(0.25, 0.5)} className="">
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: reduce ? 1 : 1.05 },
                  show: { opacity: 1, scale: 1, transition: { duration: reduce ? 0.01 : 1.4, ease: EASE } },
                }}
                className="rc-img -mx-5 sm:-mx-10 lg:mx-0"
              >
                <span aria-hidden="true" className="rc-aura" />
                <img src={treesImg} alt="Rễ sợ hãi và rễ an toàn" />
              </motion.div>

              <div className="relative z-10 -mt-[1.2em] grid grid-cols-2 gap-[1.5em] text-center">
                {[
                  { Icon: Split, title: 'Rễ Sợ Hãi', desc: 'Lựa chọn chủ yếu để tránh bất an, thất bại hoặc bị từ chối.', gold: false },
                  { Icon: Leaf, title: 'Rễ An Toàn', desc: 'Lựa chọn từ sự vững vàng, giá trị cá nhân và điều mình thực sự mong muốn.', gold: true },
                ].map(({ Icon, title, desc, gold }) => (
                  <motion.div key={title} variants={fadeUp}>
                    <Icon className={`mx-auto h-[1.9em] w-[1.9em] ${gold ? 'rc-icon-on' : ''}`} strokeWidth={1.3} style={{ color: gold ? GOLD : '#E9D8C8' }} />
                    <div className="mt-[0.4em] flex items-center justify-center gap-[0.8em]">
                      <span aria-hidden="true" className="hidden h-px w-[2.5em] sm:block" style={{ background: gold ? GOLD : 'rgba(255,255,255,.4)' }} />
                      <p className="text-[1.2em] font-semibold" style={{ color: gold ? GOLD : '#fff' }}>{title}</p>
                      <span aria-hidden="true" className="hidden h-px w-[2.5em] sm:block" style={{ background: gold ? GOLD : 'rgba(255,255,255,.4)' }} />
                    </div>
                    <p className="mx-auto mt-[0.5em] max-w-[19em] text-[0.9em] leading-[1.55] text-white/85">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Câu kết ── */}
          <motion.div {...group(0, 0.2)} className="mt-[3em] flex items-center gap-[1.5em]">
            <motion.span variants={rule} aria-hidden="true" className="hidden h-px flex-1 origin-right lg:block" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
            <motion.p variants={fadeUp} className="text-center text-[1em] italic leading-[1.6] text-white/90 lg:whitespace-nowrap">
              Thay vì chỉ cố thay đổi những gì diễn ra trên bề mặt, Beyond Fear hướng bạn nhìn lại những khuôn mẫu nằm bên dưới.
            </motion.p>
            <motion.span variants={rule} aria-hidden="true" className="hidden h-px flex-1 origin-left lg:block" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
