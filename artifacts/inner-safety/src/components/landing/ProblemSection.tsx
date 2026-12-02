import { motion, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import rootsCompareImage from '@assets/3a7a118b5aaf078c4cc85f9ecc99e6fb_1785305782800.jpg';
import { InlineCTA } from './InlineCTA';

// Cùng font với Big Idea / Hero: Be Vietnam Pro cho nội dung, Playfair Display chỉ cho tiêu đề lớn.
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

// ── Màu khóa cho cả trang: nền tối, chữ ngà, một vàng champagne ──
const IVORY = 'text-[#F3ECE0]';
const GOLD = 'text-[#E6BE6A]';

const goldText: CSSProperties = {
  fontFamily: DISPLAY_FONT,
  background: 'linear-gradient(180deg, #ffe9b0 0%, #f3c65a 55%, #e2a92f 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

// ── Type scale (5 bậc) ──
const T_DISPLAY = 'text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.25]';
const T_QUOTE = 'text-xl sm:text-2xl font-medium italic leading-snug';
const T_SUBHEAD = 'text-lg sm:text-xl font-semibold';
const T_EMPHASIS = 'text-xl sm:text-2xl font-semibold leading-snug';
const T_BODY = 'text-base sm:text-lg leading-relaxed';
const T_LABEL = 'text-sm sm:text-base font-semibold uppercase tracking-[0.16em]';
const T_CAPTION = 'text-sm sm:text-base leading-snug text-[#F3ECE0]/60';

// ── Khoảng thở: rộng ──
const BLOCK_GAP = 'mb-20 sm:mb-24 lg:mb-28';
const LINE_GAP = 'space-y-4 sm:space-y-5';

// ⚠ Nội dung dưới đây lấy từ file bạn gửi. Nếu trang đang chạy có chữ khác, dán chữ đó vào đây.
const fears = [
  {
    title: 'Sợ mình không đủ.',
    desc: 'Bạn dễ nhìn thấy điểm mạnh của người khác, nhưng lại khắt khe hơn với chính mình.',
  },
  {
    title: 'Sợ thất bại.',
    desc: 'Bạn chuẩn bị rất nhiều nhưng vẫn trì hoãn, vì bên trong vẫn có một tiếng nói: "Mình chưa đủ giỏi."',
  },
  {
    title: 'Sợ mất đi điều quan trọng.',
    desc: 'Bạn có thể cố gắng làm hài lòng, nhẫn nhịn hoặc thay đổi mình chỉ để giữ một mối quan hệ.',
  },
  {
    title: 'Sợ bị đánh giá.',
    desc: 'Bạn nghĩ rất nhiều trước khi nói, trước khi đăng một bài viết hoặc trước khi thể hiện con người thật của mình.',
  },
  {
    title: 'Sợ bắt đầu lại.',
    desc: 'Bạn tiếp tục ở lại với một công việc, một mối quan hệ hoặc một lựa chọn không còn phù hợp... chỉ vì điều chưa biết phía trước có vẻ đáng sợ hơn điều quen thuộc hiện tại.',
  },
];

const consequences = [
  'Chần chừ trước điều mình thật sự muốn.',
  'Chọn điều quen thuộc thay vì điều giúp mình phát triển.',
  'Thu nhỏ những điều mình khao khát.',
  'Đợi đến khi hoàn toàn tự tin mới cho phép mình bước tới.',
];

const fromSafety = [
  'Quyết định từ sự bình an.',
  'Dám nói điều mình thật sự nghĩ.',
  'Tin vào lựa chọn của mình hơn.',
  'Dám thử điều mới.',
  'Cho phép mình thay đổi.',
];

const fromFear = [
  'Dễ chần chừ.',
  'Dễ làm hài lòng người khác.',
  'Thường xuyên tự nghi ngờ.',
  'Ngại bước vào điều chưa quen thuộc.',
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

export function ProblemSection() {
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
          className={BLOCK_GAP}
        >
          <h2 className={`${T_DISPLAY} mx-auto mb-10 max-w-4xl pb-[0.08em] pt-[0.12em] text-center`} style={goldText}>
            SINH TỒN CHẠY NGẦM TRÔNG NHƯ THẾ NÀO TRONG CUỘC SỐNG?
          </h2>

          <div className={`mx-auto max-w-2xl text-center ${LINE_GAP} ${T_BODY} ${IVORY}/75`}>
            <p>Không phải lúc nào nó cũng trông như một cuộc khủng hoảng.</p>
            <p>
              Đôi khi, bạn vẫn đi làm.
              <br /> Vẫn chăm sóc mọi người.
              <br /> Vẫn học hỏi.
              <br /> Vẫn cố gắng phát triển bản thân.
            </p>
            <p className={`font-semibold ${IVORY}`}>
              Nhưng trong những khoảnh khắc quan trọng, một phần bên trong vẫn có thể kéo bạn về phía an toàn, quen thuộc và dễ kiểm soát hơn.
            </p>
            <p className="italic">Có thể nó xuất hiện dưới những hình thức như...</p>
          </div>
        </motion.div>

        {/* ── 5 biểu hiện: hàng sạch, không card ── */}
        <motion.ol
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`mx-auto max-w-4xl border-t border-white/10 ${BLOCK_GAP}`}
        >
          {fears.map((fear, idx) => (
            <li
              key={fear.title}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-b border-white/10 py-6 md:grid-cols-[3.5rem_1fr_1.4fr] md:gap-x-8 sm:py-7"
              data-testid={`fear-item-${idx}`}
            >
              <span className={`row-span-2 text-xl md:row-span-1 ${GOLD}`} style={{ fontFamily: DISPLAY_FONT }}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className={`col-start-2 ${T_BODY} font-medium ${IVORY}`}>{fear.title}</p>
              <p className={`col-start-2 md:col-start-3 md:row-start-1 ${T_CAPTION}`}>{fear.desc}</p>
            </li>
          ))}
        </motion.ol>

        {/* ── Hệ quả ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`mx-auto max-w-3xl ${BLOCK_GAP}`}
        >
          <div className="mb-10 space-y-2 text-center">
            <p className={`${T_QUOTE} ${IVORY}`}>Có nỗi sợ không phải là vấn đề.</p>
            <p className={`${T_QUOTE} ${IVORY}`}>Vấn đề là khi nỗi sợ bắt đầu quyết định thay bạn.</p>
          </div>
          <p className={`${T_BODY} mb-5 italic ${IVORY}/70`}>Và rồi bạn có thể...</p>
          <DashList items={consequences} dash="bg-[#E6BE6A]" />
          <p className={`${T_BODY} mt-8 font-medium ${IVORY}`}>
            Theo thời gian, khoảng cách giữa cuộc sống bạn đang có và cuộc sống bạn thật sự muốn có có thể ngày một lớn hơn.
          </p>
          <p className={`${T_EMPHASIS} mt-4 ${GOLD}`}>
            Không phải vì bạn không đủ khả năng. Bạn chỉ đang sống trong giới hạn mà nỗi sợ cho phép.
          </p>
        </motion.div>

        {/* ── Ẩn dụ cái cây ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={BLOCK_GAP}
        >
          <div className={`mx-auto max-w-2xl text-center ${LINE_GAP}`}>
            <p className={`${T_QUOTE} ${IVORY}`}>Hãy hình dung cuộc đời bạn như một cái cây.</p>
            <p className={`${T_BODY} ${IVORY}/75`}>
              Phần mọi người nhìn thấy: công việc, các mối quan hệ, những lựa chọn và hành động mỗi ngày — giống như phần thân và lá. Nhưng thứ quyết định cái cây đứng vững hay gục ngã...
              <br />
              <strong className={`font-semibold ${GOLD}`}>lại là bộ rễ nằm bên dưới.</strong>
            </p>
            <p className={`${T_QUOTE} ${IVORY}`}>Con người cũng vậy.</p>
          </div>
        </motion.div>

        {/* ── Visual thứ hai: hình bộ rễ ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={BLOCK_GAP}
        >
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-[20px] border border-white/10">
              <img
                src={rootsCompareImage}
                alt="Comparison between fear roots and safety roots"
                className="h-auto w-full"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-6 text-center">
              <p className={`${T_LABEL} ${GOLD}`}>Rễ An Toàn</p>
              <p className={`${T_LABEL} ${IVORY}/60`}>Rễ Sợ Hãi</p>
            </div>

            <p className={`mt-10 text-center ${T_BODY} italic ${IVORY}/70`}>
              "Từ xa nhìn vào, hai cái cây có thể trông giống nhau.
              <br />
              Nhưng chỉ một sẽ đứng vững qua giông bão."
            </p>
          </div>
        </motion.div>

        {/* ── Hai cột đối chiếu: chỉ đường kẻ mảnh ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 lg:gap-24"
        >
          <div className="border-t border-[#E6BE6A]/50 pt-8">
            <h3 className={`${T_SUBHEAD} mb-6 ${GOLD}`}>Khi lựa chọn từ sự vững vàng</h3>
            <DashList items={fromSafety} dash="bg-[#E6BE6A]" />
          </div>
          <div className="border-t border-white/20 pt-8">
            <h3 className={`${T_SUBHEAD} mb-6 ${IVORY}/80`}>Khi lựa chọn từ nỗi sợ</h3>
            <DashList items={fromFear} dash="bg-white/40" />
          </div>
        </motion.div>

        {/* ── Cầu nối sang giải pháp ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-20 max-w-2xl text-center sm:mt-24 lg:mt-28"
        >
          <p className={`${T_BODY} ${IVORY}/75 mb-4`}>Nếu bạn nhận ra mình trong một vài điều trên...</p>
          <p className={`${T_QUOTE} ${IVORY} mb-3`}>Tin vui là bạn không cần ép mình mạnh mẽ hơn.</p>
          <p className={`${T_QUOTE} ${IVORY} mb-3`}>
            Bạn chỉ cần bắt đầu nhìn rõ những “gốc rễ” - những niềm tin và khuôn mẫu cũ - đang ảnh hưởng đến lựa chọn của mình.
          </p>
          <p className={`${T_EMPHASIS} mt-5 ${GOLD}`}>Và những gốc rễ đó có thể được thay đổi từng bước.</p>

          <p className={`${T_BODY} ${IVORY} mt-8`}>
            Đó là nền tảng của <strong className="font-semibold">Inner Safety Method™</strong>.
          </p>
          <p className={`${T_BODY} ${IVORY}/75 mt-2`}>
            Thay vì chỉ cố ép mình hành động khác đi, bạn sẽ học cách:
          </p>
          <p className={`${T_BODY} font-medium ${GOLD} mt-2`}>
            nhìn rõ nỗi sợ → nhận ra những niềm tin phía sau → thay đổi góc nhìn → củng cố niềm tin vào bản thân → lựa chọn và hành động khác đi.
          </p>
          <InlineCTA
            headline="Bắt đầu khóa học BEYOND FEAR™  — ngay hôm nay."
            subtext="Chỉ 20 phút mỗi ngày, trong 7 ngày."
          />
        </motion.div>
      </div>
    </section>
  );
}
