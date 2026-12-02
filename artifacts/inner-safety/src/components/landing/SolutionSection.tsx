import { motion, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Waves, Flame, BrainCircuit, Compass, Sunrise } from 'lucide-react';
import goldenRootsImage from '@assets/b7c36e0667cc4b981650a080f50a5cc8_1785305788815.jpg';

// Cùng hệ font với Big Idea / Problem
const GOOGLE_FONT_ID = 'font-bf-display';
function useSectionFonts() {
  useEffect(() => {
    if (document.getElementById(GOOGLE_FONT_ID)) return;
    const link = document.createElement('link');
    link.id = GOOGLE_FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap';
    document.head.appendChild(link);
  }, []);
}

const BODY_FONT = "'Be Vietnam Pro', sans-serif";
const DISPLAY_FONT = "'Playfair Display', Georgia, serif";

const IVORY = 'text-[#F3ECE0]';
const GOLD = 'text-[#E6BE6A]';

const goldText: CSSProperties = {
  fontFamily: DISPLAY_FONT,
  background: 'linear-gradient(180deg, #ffe9b0 0%, #f3c65a 55%, #e2a92f 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const T_DISPLAY = 'text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.25]';
const T_QUOTE = 'text-xl sm:text-2xl font-medium italic leading-snug';
const T_SUBHEAD = 'text-lg sm:text-xl font-semibold';
const T_EMPHASIS = 'text-xl sm:text-2xl font-semibold leading-snug';
const T_BODY = 'text-base sm:text-lg leading-relaxed';
const T_LABEL = 'text-sm sm:text-base font-semibold uppercase tracking-[0.16em]';
const T_CAPTION = 'text-sm sm:text-base leading-relaxed text-[#F3ECE0]/65';

const BLOCK_GAP = 'mb-20 sm:mb-24 lg:mb-28';
const LINE_GAP = 'space-y-4 sm:space-y-5';

const layers = [
  {
    icon: Waves,
    stage: 'NHẬN BIẾT',
    title: 'NHÌN RÕ NỖI SỢ',
    text: 'Nhận ra điều gì thường khiến bạn chùn bước, tự nghi ngờ hoặc quay về lựa chọn quen thuộc.',
  },
  {
    icon: Flame,
    stage: 'THẤU HIỂU',
    title: 'Hiểu điều nằm phía sau',
    text: 'Nhìn lại những cảm xúc, trải nghiệm và góc nhìn cũ vẫn đang ảnh hưởng đến lựa chọn hiện tại.',
  },
  {
    icon: BrainCircuit,
    stage: 'THAY ĐỔI',
    title: 'Viết lại niềm tin giới hạn',
    text: 'Nhận ra những niềm tin không còn phù hợp và xây dựng một cách nhìn mới về chính mình.',
  },
  {
    icon: Compass,
    stage: 'KẾT NỐI',
    title: 'Trở về với chính mình',
    text: 'Kết nối lại với điều bạn thật sự muốn, giá trị của bạn và tiếng nói bên trong của chính mình.',
  },
  {
    icon: Sunrise,
    stage: 'BƯỚC TỚI',
    title: 'Biến điều mình hiểu thành hành động',
    text: 'Chọn một bước rõ ràng và bắt đầu hành động từ phiên bản vững vàng hơn của chính mình.',
  },
];

const outcomes = [
  'Dám nói điều mình thật sự nghĩ.',
  'Giữ được sự rõ ràng khi gặp áp lực.',
  'Ra quyết định mà không suy nghĩ mãi không thôi.',
  'Theo đuổi điều mình thật sự mong muốn.',
];

const stillFeelings = ['Suy nghĩ quá nhiều', 'Trì hoãn', 'Tự nghi ngờ', 'Sợ bị đánh giá'];

const notList = ['Ép bản thân phải luôn tích cực.', 'Cố tỏ ra mạnh mẽ hơn.', 'Phớt lờ hoặc chống lại nỗi sợ.'];
const isList = [
  'Hiểu điều gì đang thật sự giữ mình lại.',
  'Nhìn rõ những niềm tin và khuôn mẫu cũ phía sau nỗi sợ.',
  'Xây dựng sự vững vàng để lựa chọn và hành động khác đi.',
];

function DashList({ items, dash }: { items: string[]; dash: string }) {
  return (
    <ul className={LINE_GAP}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span aria-hidden className={`mt-[0.8em] h-px w-4 shrink-0 ${dash}`} />
          <span className={`${T_BODY} ${IVORY}/80`}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function SolutionSection() {
  useSectionFonts();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className={`relative bg-[#0D0817] py-24 sm:py-28 lg:py-[130px] ${IVORY}`}
      style={{ fontFamily: BODY_FONT }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50% 30% at 50% 0%, rgba(110,50,160,.14), transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* ── Tiêu đề ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center ${BLOCK_GAP}`}
        >
          <h2 className={`${T_DISPLAY} mx-auto mb-8 max-w-4xl pb-[0.08em] pt-[0.12em]`} style={goldText}>
            KHÁM PHÁ INNER SAFETY METHOD™
          </h2>
          <p className={`mx-auto max-w-2xl ${T_BODY} ${IVORY}/75`}>
            Phương pháp giúp bạn nhìn rõ và thay đổi những “gốc rễ” đang khiến nỗi sợ tiếp tục ảnh hưởng đến lựa chọn của mình.
          </p>
        </motion.div>

        {/* ── Visual: bộ rễ vàng ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className={`mx-auto max-w-4xl ${BLOCK_GAP}`}
        >
          <div className="overflow-hidden rounded-[20px] border border-white/10">
            <img src={goldenRootsImage} alt="Golden glowing roots representing inner safety" className="h-auto w-full" />
          </div>
        </motion.div>

        {/* ── Không / Là: hai cột, chỉ đường kẻ ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mb-16 grid max-w-5xl gap-12 sm:mb-20 md:grid-cols-2 lg:gap-24"
        >
          <div className="border-t border-white/20 pt-8">
            <p className={`${T_LABEL} mb-6 ${IVORY}/60`}>Inner Safety Method™ không giúp bạn...</p>
            <DashList items={notList} dash="bg-white/40" />
          </div>
          <div className="border-t border-[#E6BE6A]/50 pt-8">
            <p className={`${T_LABEL} mb-6 ${GOLD}`}>Inner Safety Method™ giúp bạn...</p>
            <DashList items={isList} dash="bg-[#E6BE6A]" />
          </div>
        </motion.div>

        {/* ── Câu nối ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`mx-auto max-w-2xl text-center ${T_BODY} ${IVORY}/75 ${BLOCK_GAP}`}
        >
          Inner Safety Method™ không chỉ giúp bạn cảm thấy tốt hơn trong một khoảnh khắc. Mục tiêu là giúp bạn nhìn xuống{' '}
          <span className={`font-semibold ${GOLD}`}>"bộ rễ"</span> - những niềm tin, góc nhìn và cách phản ứng đã hình thành theo thời gian - để từng bước tạo ra một cách sống mới.
        </motion.p>

        {/* ── Nghịch lý: không khung, chỉ hai đường kẻ ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
          className={`mx-auto max-w-3xl ${BLOCK_GAP}`}
        >
          <div className="space-y-4 border-y border-white/10 py-12 text-center sm:py-14">
            <p className={`${T_LABEL} ${GOLD}`}>Điều thú vị là...</p>
            <p className={`${T_QUOTE} ${IVORY}`}>Bạn càng cố loại bỏ nỗi sợ, nó càng trở nên mạnh hơn.</p>
            <p className={`${T_BODY} ${IVORY}/75 pt-2`}>
              Điều đó không có nghĩa là bạn yếu. Cũng không phải vì bạn thiếu ý chí.
              <br className="hidden sm:block" />
              Có thể đơn giản là{' '}
              <span className={`font-semibold ${GOLD}`}>một phần trong bạn vẫn đang tin rằng cách cũ là lựa chọn an toàn hơn.</span>
            </p>
          </div>
        </motion.div>

        {/* ── Các biểu hiện còn lại: chữ thuần ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`mx-auto max-w-2xl text-center ${BLOCK_GAP}`}
        >
          <p className={`${T_BODY} ${IVORY}/75 mb-6`}>
            Và khi những niềm tin cũ vẫn còn đó, chúng có thể tiếp tục xuất hiện dưới dạng:
          </p>
          <ul className="mb-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {stillFeelings.map((item) => (
              <li key={item} className={`flex items-center gap-2 ${T_BODY} font-medium ${IVORY}`}>
                <span aria-hidden className="h-1 w-1 rounded-full bg-[#E6BE6A]" />
                {item}
              </li>
            ))}
          </ul>
          <p className={`${T_BODY} italic ${IVORY}/70`}>...dù bạn đã cố thay đổi rất nhiều lần.</p>
        </motion.div>

        {/* ── Giải thích cốt lõi ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`mx-auto max-w-3xl text-center ${BLOCK_GAP}`}
        >
          <p className={`${T_EMPHASIS} ${IVORY} mb-5`}>Trong 7 ngày, bạn sẽ không phải ép mình mạnh mẽ hơn.</p>
          <p className={`${T_BODY} ${IVORY}/75`}>
            Thay vào đó, bạn sẽ từng bước hiểu mình rõ hơn, nhìn lại những niềm tin đang giữ mình lại và tạo ra những lựa chọn mới.
          </p>

          <div className="mt-14 border-t border-white/10 pt-12">
            <p className={`${T_BODY} ${IVORY}/80`}>
              Khi <span className={`font-semibold ${GOLD}`}>"bộ rễ"</span> thay đổi...
              <br className="hidden sm:block" />
              bạn có thể bắt đầu thấy mình dễ dàng hơn khi:
            </p>
            <ul className="mx-auto mt-8 max-w-xl space-y-4 text-left">
              {outcomes.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-[#E6BE6A]" />
                  <span className={`${T_BODY} font-medium ${IVORY}`}>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ── 5 bước: timeline gọn, một kiểu lặp lại ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto max-w-3xl"
        >
          <h3 className={`${T_SUBHEAD} mb-2 text-center ${IVORY}`}>
            Inner Safety Method™ — 5 bước từ nỗi sợ đến hành động
          </h3>
          <p className={`mb-12 text-center ${T_CAPTION}`}>
            Các bài học và bài thực hành trong khóa học đều phục vụ một trong 5 bước dưới đây.
          </p>

          <ol className="border-t border-white/10">
            {layers.map((layer, idx) => (
              <motion.li
                key={layer.stage}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + idx * 0.12 }}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/10 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6"
                data-testid={`method-layer-${idx}`}
              >
                <span className={`row-span-3 text-2xl ${GOLD}`} style={{ fontFamily: DISPLAY_FONT }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm ${GOLD}`}>
                  <layer.icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                  {layer.stage}
                </p>
                <p className={`mt-1 ${T_BODY} font-semibold ${IVORY}`}>{layer.title}</p>
                <p className={`mt-1 ${T_CAPTION}`}>{layer.text}</p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
