import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import img01 from '@assets/problem_01.jpg';
import img02 from '@assets/problem_02.jpg';
import img03 from '@assets/problem_03.jpg';
import img04 from '@assets/problem_04.jpg';
import img05 from '@assets/problem_05.jpg';
import img06 from '@assets/problem_06.jpg';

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

// Copy đã chốt: giữ nguyên từng chữ
const cards = [
  {
    img: img01,
    title: 'Luôn phải bận rộn',
    desc: 'Liên tục làm việc, học hỏi và cố gắng, nhưng lại khó thật sự cho phép mình dừng lại và nghỉ ngơi.',
  },
  {
    img: img02,
    title: 'Cầu toàn và trì hoãn',
    desc: 'Chuẩn bị rất nhiều, nhưng vẫn chưa bắt đầu vì luôn cảm thấy mình chưa đủ giỏi, chưa đủ chắc chắn hoặc chưa đủ sẵn sàng.',
  },
  {
    img: img03,
    title: 'Luôn làm hài lòng',
    desc: 'Khó nói không, dễ nhường nhịn và thường đặt nhu cầu của người khác lên trước điều mình thật sự muốn.',
  },
  {
    img: img04,
    title: 'Cần kiểm soát mọi thứ',
    desc: 'Luôn cố dự đoán trước mọi khả năng, khó chịu với sự bất định và chỉ thấy yên tâm khi mọi thứ nằm trong dự tính.',
  },
  {
    img: img05,
    title: 'Thu mình và mất kết nối',
    desc: 'Vẫn hoàn thành trách nhiệm mỗi ngày, nhưng ngày càng khó kết nối với cảm xúc, mong muốn hoặc niềm vui của chính mình.',
  },
  {
    img: img06,
    title: 'Quay về điều quen thuộc',
    desc: 'Tiếp tục ở lại với một công việc, mối quan hệ hoặc lựa chọn không còn phù hợp, chỉ vì điều chưa biết có vẻ khó đối diện hơn.',
  },
];

const css = `
  .ps-section {
    background:
      radial-gradient(60% 35% at 80% 30%, rgba(120,60,150,.16), transparent 70%),
      radial-gradient(50% 40% at 5% 68%, rgba(90,40,120,.12), transparent 70%);
  }
  .ps-section, .ps-section p { font-family: 'Be Vietnam Pro', sans-serif; }
  .ps-section h2, .ps-section h3 { font-family: 'Be Vietnam Pro', sans-serif !important; letter-spacing: -0.01em; }
  .ps-section h2 { font-weight: 700 !important; }
  .ps-wrap { container-type: inline-size; }
  .ps-body { font-size: 16px; }
  @media (min-width: 1024px) {
    /* 1em = 18px ở khung rộng 1274px, tự co giãn theo màn hình */
    .ps-body { font-size: calc(100cqw / 70.8); }
  }
  .ps-cream, .ps-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 0.12em 0.04em;
  }
  .ps-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .ps-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  /* Thẻ: ảnh zoom nhẹ khi rê chuột, viền sáng lên */
  .ps-img { transition: transform 0.9s cubic-bezier(.22,1,.36,1); will-change: transform; }
  .ps-card { transition: border-color .4s ease, box-shadow .4s ease; }
  .ps-card:hover { border-color: rgba(243,203,142,.85); box-shadow: 0 10px 34px rgba(0,0,0,.35), 0 0 22px rgba(243,203,142,.12); }
  .ps-card:hover .ps-img { transform: scale(1.06); }
  /* Vệt vàng quét qua câu in hoa một lần khi cuộn tới */
  .ps-sweep {
    background-image:
      linear-gradient(100deg, transparent 38%, rgba(255,255,255,.95) 50%, transparent 62%),
      linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%);
    background-size: 260% 100%, 100% 100%;
    background-repeat: no-repeat;
    animation: ps-sweep 1.8s ease-out 1.2s 1 both;
  }
  @keyframes ps-sweep { from { background-position: 100% 0, 0 0; } to { background-position: 0% 0, 0 0; } }
  @media (prefers-reduced-motion: reduce) {
    .ps-img { transition: none; }
    .ps-card:hover .ps-img { transform: none; }
    .ps-sweep { animation: none; }
  }
  .ps-fade::after {
    content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 38%;
    background: linear-gradient(180deg, transparent, #1B0F1E);
  }
`;

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7 },
};

// Số cột của lưới thẻ (1 / 2 / 3), để các thẻ cùng hàng hiện lệch nhau một nhịp ngắn theo cột
function useColumns() {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const lg = window.matchMedia('(min-width: 1024px)');
    const sm = window.matchMedia('(min-width: 640px)');
    const on = () => setCols(lg.matches ? 3 : sm.matches ? 2 : 1);
    on();
    lg.addEventListener('change', on);
    sm.addEventListener('change', on);
    return () => {
      lg.removeEventListener('change', on);
      sm.removeEventListener('change', on);
    };
  }, []);
  return cols;
}

export function ProblemSection() {
  useSectionFonts();
  const reduce = !!useReducedMotion();
  const cols = useColumns();
  const [swept, setSwept] = useState(false);

  // Mỗi khối hiện riêng, theo thứ tự đọc: tiêu đề → đoạn mở → từng thẻ → từng câu kết
  const rv = (delay = 0, y = 26) => ({
    initial: { opacity: 0, y: reduce ? 0 : y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section className="ps-section relative px-5 py-20 text-[#F6EFE6] sm:px-10 sm:py-24 lg:px-12 lg:py-[clamp(96px,8.5vw,150px)]">
      <style>{css}</style>

      <div className="ps-wrap mx-auto max-w-[1274px]">
        <div className="ps-body">
          <div>
            <motion.h2 {...rv(0)} className="text-[2.1em] font-bold leading-[1.22] lg:text-[3.1em]">
              <span className="lg:block">
                <span className="ps-cream">Khi điều từng giúp bạn thích nghi </span>
              </span>
              <span className="lg:block">
                <span className="ps-gold">bắt đầu giới hạn cách bạn lựa chọn</span>
              </span>
            </motion.h2>
            <motion.p {...rv(0.5)} className="mt-[1.1em] text-[1.1em] leading-[1.5] text-white/90 lg:text-justify [text-align-last:left] [text-wrap:pretty]">
              Những cách cũ không phải lúc nào cũng dễ nhận ra. <br /> Đôi khi, chúng xuất hiện ngay trong những việc rất bình thường: cách chúng ta làm việc, kết nối với người khác và đưa ra quyết định mỗi ngày.
            </motion.p>
          </div>

          <ol className="mt-[3.2em] grid grid-cols-1 gap-[1.3em] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[1.7em]">
            {cards.map((card, i) => (
              <motion.li
                {...reveal}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, delay: reduce ? 0 : (i % cols) * 0.2 },
                }}
                whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.25 } }}
                key={card.title}
                className="ps-card overflow-hidden rounded-2xl border border-[#C08A5C]/60 bg-[#1B0F1E]"
                data-testid={`fear-item-${i}`}
              >
                <div className="ps-fade relative aspect-[409/226]">
                  <img src={card.img} alt="" loading="lazy" className="ps-img h-full w-full object-cover" />
                </div>
                <div className="px-[1.25em] pb-[1.6em] pt-[0.7em]">
                  <div className="flex items-center gap-[0.9em]">
                    <span className="shrink-0 rounded-lg border border-[#D9A866] px-[0.7em] py-[0.25em] text-[1em] font-medium leading-snug text-[#F3D3A0]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[1.25em] font-semibold leading-snug text-[#F5D9AC]">{card.title}</h3>
                  </div>
                  <p className="mt-[1em] text-[0.95em] leading-[1.65] text-white/90 [text-wrap:pretty]">
                    {card.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="mt-[5em]">
            <motion.p {...rv(0)} className="mx-auto max-w-[60em] text-[1.3em] italic leading-[1.5] text-[#F3CB8E] lg:text-center lg:text-[1.45em] [text-wrap:pretty]">
              Bạn có thể muốn một cuộc sống khác - nhưng những phản ứng cũ<br className="hidden lg:block" />{' '}vẫn kéo bạn về điều quen thuộc.
            </motion.p>
            <motion.p {...rv(0.35)} className="mx-auto mt-[1.7em] max-w-[60em] leading-[1.7] text-white/90 lg:text-center [text-wrap:pretty]">
              Trì hoãn, kiểm soát, làm hài lòng người khác hay thu mình có thể trông rất khác nhau.<br className="hidden lg:block" />{' '}Nhưng đôi khi, phía sau chúng là cùng một xu hướng:
            </motion.p>
            <motion.div {...rv(0.35)} className="mt-[2.8em]">
            <motion.p
              viewport={{ once: true, amount: 0.8 }}
              onViewportEnter={() => setSwept(true)}
              className="mx-auto max-w-[44em] text-[1.35em] font-bold leading-[1.35] tracking-[0.01em] lg:text-center lg:text-[1.55em] [text-wrap:balance]"
            >
              <span className={swept && !reduce ? 'ps-gold ps-sweep' : 'ps-gold'}>CHỌN ĐIỀU QUEN THUỘC THAY VÌ ĐIỀU MÌNH THỰC SỰ MUỐN.</span>
            </motion.p>
            </motion.div>
            <motion.p {...rv(0.2)} className="mt-[2em] text-[1.1em] italic leading-[1.6] text-[#F3CB8E] lg:text-center">
              Đó là lúc những khuôn mẫu sinh tồn bắt đầu quyết định thay bạn.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
