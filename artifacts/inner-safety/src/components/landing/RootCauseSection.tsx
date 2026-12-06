import { motion } from 'framer-motion';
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
  .rc-img img {
    display: block; width: 100%; height: auto;
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 96%, transparent 100%), linear-gradient(180deg, transparent 0%, #000 10%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 96%, transparent 100%), linear-gradient(180deg, transparent 0%, #000 10%, #000 70%, transparent 100%);
    -webkit-mask-composite: source-in; mask-composite: intersect;
  }
`;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7 },
};

export function RootCauseSection() {
  useSectionFonts();

  return (
    <section className="rc-section relative overflow-hidden px-5 py-14 text-[#F6EFE6] sm:px-10 lg:px-12 lg:py-16">
      <style>{css}</style>

      <div className="rc-wrap mx-auto max-w-[1274px]">
        <div className="rc-body">
          <div className="grid items-start gap-10 lg:grid-cols-[44fr_56fr] lg:gap-0">
            {/* ── Cột chữ ── */}
            <motion.div {...reveal} className="lg:pt-[1.2em] lg:pr-[1.5em]">
              <div className="flex items-center gap-[1.4em]">
                <p className="text-[0.82em] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
                  Gốc rễ của vòng lặp sinh tồn
                </p>
                <span aria-hidden="true" className="hidden h-px flex-1 lg:block" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
              </div>

              <h2 className="mt-[1.1em] text-[1.9em] font-bold leading-[1.2] tracking-[-0.01em] lg:text-[2.7em] lg:leading-[1.18]">
                <span className="rc-cream">Vì sao chúng ta cứ quay về </span>
                <span className="rc-cream">những </span>
                <span className="rc-gold">khuôn mẫu cũ?</span>
              </h2>
              <div aria-hidden="true" className="mt-[1.1em] h-px w-[3em]" style={{ background: GOLD }} />

              <p className="mt-[1.4em] leading-[1.65] text-white/85 [text-wrap:pretty]">
                Khi một tình huống tạo cảm giác bất an, chúng ta có thể quay về những cách phản ứng quen thuộc: né tránh, kiểm soát, làm hài lòng hoặc thu mình.
              </p>
              <p className="mt-[0.9em] leading-[1.65] text-white/85 [text-wrap:pretty]">
                Nếu phản ứng ấy mang lại cảm giác nhẹ nhõm tạm thời, nó có thể tiếp tục được củng cố và trở thành một khuôn mẫu khó thay đổi.
              </p>

              <p className="mt-[1.2em] text-[1.55em] font-medium italic leading-[1.4]" style={{ color: '#F3CB8E' }}>
                Điều từng bảo vệ bạn trong quá khứ có thể đang giới hạn những lựa chọn của bạn hôm nay.
              </p>
            </motion.div>

            {/* ── Cột ảnh + hai nhãn ── */}
            <motion.div {...reveal} className="">
              <div className="rc-img -mx-5 sm:-mx-10 lg:mx-0">
                <img src={treesImg} alt="Rễ sợ hãi và rễ an toàn" />
              </div>

              <div className="relative z-10 -mt-[1.2em] grid grid-cols-2 gap-[1.5em] text-center">
                {[
                  { Icon: Split, title: 'Rễ Sợ Hãi', desc: 'Lựa chọn chủ yếu để tránh bất an, thất bại hoặc bị từ chối.', gold: false },
                  { Icon: Leaf, title: 'Rễ An Toàn', desc: 'Lựa chọn từ sự vững vàng, giá trị cá nhân và điều mình thực sự mong muốn.', gold: true },
                ].map(({ Icon, title, desc, gold }) => (
                  <div key={title}>
                    <Icon className="mx-auto h-[1.9em] w-[1.9em]" strokeWidth={1.3} style={{ color: gold ? GOLD : '#E9D8C8' }} />
                    <div className="mt-[0.4em] flex items-center justify-center gap-[0.8em]">
                      <span aria-hidden="true" className="hidden h-px w-[2.5em] sm:block" style={{ background: gold ? GOLD : 'rgba(255,255,255,.4)' }} />
                      <p className="text-[1.2em] font-semibold" style={{ color: gold ? GOLD : '#fff' }}>{title}</p>
                      <span aria-hidden="true" className="hidden h-px w-[2.5em] sm:block" style={{ background: gold ? GOLD : 'rgba(255,255,255,.4)' }} />
                    </div>
                    <p className="mx-auto mt-[0.5em] max-w-[19em] text-[0.9em] leading-[1.55] text-white/85">{desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Câu kết ── */}
          <motion.div {...reveal} className="mt-[3em] flex items-center gap-[1.5em]">
            <span aria-hidden="true" className="hidden h-px flex-1 lg:block" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
            <p className="text-center text-[1em] italic leading-[1.6] text-white/90 lg:whitespace-nowrap">
              Thay vì chỉ cố thay đổi những gì diễn ra trên bề mặt, Beyond Fear hướng bạn nhìn lại những khuôn mẫu nằm bên dưới.
            </p>
            <span aria-hidden="true" className="hidden h-px flex-1 lg:block" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
