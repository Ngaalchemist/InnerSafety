import { motion } from 'framer-motion';
import { useEffect } from 'react';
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

// Mỗi phần tử trong desc là một dòng trên máy tính (đúng như bản thiết kế)
const cards = [
  {
    img: img01,
    title: 'Luôn phải bận rộn',
    desc: ['Liên tục làm việc, học hỏi và cố gắng,', 'nhưng lại cảm thấy không yên khi cho', 'phép mình nghỉ ngơi.'],
  },
  {
    img: img02,
    title: 'Cầu toàn và trì hoãn',
    desc: ['Chuẩn bị rất nhiều, nhưng vẫn chưa', 'bắt đầu vì cảm thấy mình chưa đủ giỏi', 'hoặc chưa sẵn sàng.'],
  },
  {
    img: img03,
    title: 'Luôn làm hài lòng',
    desc: ['Khó nói không, dễ nhường nhịn và đặt', 'nhu cầu của người khác lên trước điều', 'mình thực sự muốn.'],
  },
  {
    img: img04,
    title: 'Cần kiểm soát mọi thứ',
    desc: ['Suy nghĩ trước mọi khả năng, khó chấp', 'nhận sự bất định và chỉ thấy yên tâm khi', 'mọi thứ nằm trong dự tính.'],
  },
  {
    img: img05,
    title: 'Thu mình và tê lặng',
    desc: ['Vẫn hoàn thành trách nhiệm mỗi ngày,', 'nhưng đôi khi khó kết nối với cảm xúc,', 'mong muốn và niềm vui của chính mình.'],
  },
  {
    img: img06,
    title: 'Quay về điều quen thuộc',
    desc: ['Tiếp tục một công việc, mối quan hệ hoặc', 'lựa chọn không còn phù hợp vì điều chưa', 'biết có vẻ đáng sợ hơn.'],
  },
];

const css = `
  .ps-section {
    background:
      radial-gradient(60% 35% at 80% 0%, rgba(120,60,150,.28), transparent 70%),
      radial-gradient(50% 40% at 0% 100%, rgba(90,40,120,.22), transparent 70%),
      #150C1D;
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
  .ps-fade::after {
    content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 38%;
    background: linear-gradient(180deg, transparent, #1B0F1E);
  }
`;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7 },
};

export function ProblemSection() {
  useSectionFonts();

  return (
    <section className="ps-section relative px-5 py-14 text-[#F6EFE6] sm:px-10 lg:px-12 lg:py-16">
      <style>{css}</style>

      <div className="ps-wrap mx-auto max-w-[1274px]">
        <div className="ps-body">
          <motion.div {...reveal}>
            <h2 className="text-[2.1em] font-bold leading-[1.22] lg:text-[3.1em]">
              <span className="lg:block">
                <span className="ps-cream">Khi chế độ sinh tồn trở thành </span>
              </span>
              <span className="lg:block">
                <span className="ps-gold">một cách sống</span>
              </span>
            </h2>
            <p className="mt-[0.8em] text-[1.1em] leading-[1.5] text-white/90 lg:text-justify [text-align-last:left] [text-wrap:pretty]">
              Không phải lúc nào sự mắc kẹt cũng trông giống một cuộc khủng hoảng. Đôi khi, nó ẩn ngay trong cách chúng ta làm việc, yêu thương và đưa ra lựa chọn mỗi ngày.
            </p>
          </motion.div>

          <ol className="mt-[1.9em] grid grid-cols-1 gap-[0.9em] sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <motion.li
                {...reveal}
                key={card.title}
                className="overflow-hidden rounded-2xl border border-[#C08A5C]/60 bg-[#1B0F1E]"
                data-testid={`fear-item-${i}`}
              >
                <div className="ps-fade relative aspect-[409/226]">
                  <img src={card.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="px-[1em] pb-[1.1em] pt-[0.3em]">
                  <div className="flex items-center gap-[0.8em]">
                    <span className="shrink-0 rounded-lg border border-[#D9A866] px-[0.7em] py-[0.25em] text-[1em] font-medium leading-snug text-[#F3D3A0]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[1.25em] font-semibold leading-snug text-[#F5D9AC]">{card.title}</h3>
                  </div>
                  <p className="mt-[0.7em] text-[0.95em] leading-[1.55] text-white/90 [text-wrap:pretty]">
                    {card.desc.join(' ')}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          <motion.div {...reveal} className="mt-[2em]">
            <p className="text-[1.4em] italic leading-[1.4] text-[#F3CB8E] lg:text-center lg:text-[1.6em] lg:whitespace-nowrap">
              Khi sự an toàn trở thành ưu tiên duy nhất, cuộc sống có thể ngày càng thu hẹp.
            </p>
            <p className="mt-[0.7em] leading-[1.55] text-white/90 lg:text-justify [text-align-last:left] [text-wrap:pretty]">
              Những biểu hiện này có thể đến từ nhiều nguyên nhân. Nhận diện chúng là cơ hội để nhìn lại những khuôn mẫu đang ảnh hưởng đến lựa chọn của mình.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
