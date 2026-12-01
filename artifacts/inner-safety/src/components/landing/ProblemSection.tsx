import { motion, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import rootsCompareImage from '@assets/3a7a118b5aaf078c4cc85f9ecc99e6fb_1785305782800.jpg';
import { InlineCTA } from './InlineCTA';

// Self-loads both fonts so the section renders correctly even if the
// project's global CSS doesn't import them.
// - Manrope: body copy, quotes, labels, lists — everything but the headline.
// - Playfair Display: reserved for the single H2 display moment only.
const GOOGLE_FONT_ID = 'font-manrope-playfair';
function useSectionFonts() {
  useEffect(() => {
    if (document.getElementById(GOOGLE_FONT_ID)) return;
    const link = document.createElement('link');
    link.id = GOOGLE_FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap';
    document.head.appendChild(link);
  }, []);
}

// ── Type scale ─────────────────────────────────────────────────────
// Exactly 5 tiers, reused everywhere instead of ad-hoc sizes per block.
// Never exceed T_SUBHEAD's weight (font-bold) outside the H2 — a heavier
// weight than the section's own headline reads as a mistake, not emphasis.
const T_DISPLAY = 'text-4xl sm:text-5xl lg:text-6xl font-bold'; // the one headline
const T_QUOTE = 'text-xl sm:text-2xl font-medium italic'; // pull-quote / emphasis lines
const T_SUBHEAD = 'text-xl sm:text-2xl font-bold'; // h3-level section subheads
const T_EMPHASIS = 'text-xl sm:text-2xl font-bold leading-snug'; // one-line punchline, same size/weight as T_SUBHEAD — never bolder, never a custom breakpoint size
const T_BODY = 'text-base sm:text-lg leading-relaxed'; // all paragraphs and list items
const T_LABEL = 'text-sm sm:text-base font-bold uppercase tracking-wide'; // small tags/badges
const T_CAPTION = 'text-sm sm:text-base text-foreground/55 leading-snug'; // secondary line under a list item

// ── Spacing rhythm ─────────────────────────────────────────────────
// Exactly 2 tiers: gap between major blocks, gap between lines inside a block.
const BLOCK_GAP = 'mb-12 sm:mb-16';
const LINE_GAP = 'space-y-4 sm:space-y-5';

const fears = [
  {
    title: 'Tự nghi ngờ ngay cả khi mình làm tốt.',
    desc: 'Bạn dễ nhìn thấy điểm mạnh của người khác, nhưng khi nhìn lại việc mình làm, bạn thường chỉ thấy chỗ còn thiếu.',
  },
  {
    title: 'Chuẩn bị mãi mà vẫn chưa bắt đầu.',
    desc: 'Bạn đã lên kế hoạch, sửa đi sửa lại và vẫn tự nhủ cần chuẩn bị thêm một chút mới có thể bắt tay vào làm.',
  },
   {
    title: 'Gật đầu để giữ hòa khí.',
    desc: 'Bạn nói “được” dù muốn từ chối, hoặc giữ im lặng về điều mình cần vì lo mối quan hệ sẽ thay đổi.',
  },
  {
    title: 'Cân nhắc từng lời trước khi lên tiếng.',
    desc: 'Bạn soạn xong một bài viết rồi để trong bản nháp, hoặc giữ lại ý kiến trong cuộc họp vì còn bận đoán người khác sẽ nghĩ gì.',
  },
  {
    title: 'Ở lại với điều đã quen.',
    desc: 'Bạn biết một công việc hay mối quan hệ đã không còn phù hợp, nhưng vẫn tiếp tục vì ít nhất bạn biết mình sẽ gặp điều gì ở đó.',
  },
  ];

export function ProblemSection() {
  useSectionFonts();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 relative"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Headline block — the one serif moment ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-8 sm:mb-10`}
        >
          <h2
            className={`${T_DISPLAY} leading-[1.2] py-[0.08em] text-gradient-gold mb-6`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            SINH TỒN CHẠY NGẦM TRÔNG NHƯ THẾ NÀO TRONG CUỘC SỐNG?
          
          </h2>

          <div className={`max-w-3xl mx-auto ${LINE_GAP} ${T_BODY} text-foreground/80`}>
            <p>Sinh tồn chạy ngầm có thể hiện diện ngay cả khi ngày của bạn vẫn diễn ra như thường.</p>
            <p>
              <span className="sm:whitespace-nowrap">
               Đôi khi, bạn vẫn đi làm.
                <br /> Vẫn chăm sóc mọi người.
                <br /> Vẫn học hỏi. 
                <br /> Vẫn cố gắng phát triển bản thân. 
              </span>
              <br />
              <strong className="text-foreground">
                Nhưng trong những khoảnh khắc quan trọng, một phần bên trong vẫn có thể kéo bạn về phía an toàn, quen thuộc và dễ kiểm soát hơn.
              </strong>
            </p>
            <p className="italic">Bạn có thể nhận ra những phản ứng ấy trong những tình huống rất quen.</p>
          </div>
        </motion.div>

        {/* ── Fear list — same body scale as everything else, not oversized ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`max-w-2xl mx-auto ${BLOCK_GAP}`}
        >
          {fears.map((fear, idx) => (
            <motion.div
              key={fear.title}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.08 }}
              className="flex items-start gap-3 py-3 sm:py-3.5 border-b border-border/30"
              data-testid={`fear-item-${idx}`}
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className={`${T_BODY} text-foreground/90`}>{fear.title}</p>
                <p className={`${T_CAPTION} mt-1`}>{fear.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Consequence block ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`max-w-3xl mx-auto ${BLOCK_GAP}`}
        >
          <p className={`${T_QUOTE} text-foreground mb-2`}>
           Những phản ứng ấy có thể từng giúp bạn tự bảo vệ mình.
          </p>
          <p className={`${T_QUOTE} text-foreground mb-4`}>
            Qua thời gian, chúng có thể trở thành phản xạ và âm thầm định hướng cách bạn lựa chọn.
          </p>
          <p className={`${T_BODY} italic text-foreground/70 mb-4`}>Và rồi bạn có thể...</p>
          <ul className={`${LINE_GAP} pl-4 sm:pl-6`}>
            <li className="flex items-start gap-2 sm:gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className={`${T_BODY} text-foreground/80`}>
                Chần chừ trước điều mình thật sự muốn.
              </span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className={`${T_BODY} text-foreground/80`}>
                Chọn điều quen thuộc thay vì điều giúp mình phát triển.
              </span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className={`${T_BODY} text-foreground/80`}>
                Thu nhỏ những điều mình khao khát.
              </span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className={`${T_BODY} text-foreground/80`}>
                Đợi đến khi hoàn toàn tự tin mới cho phép mình bước tới.
              </span>
            </li>
          </ul>
          <p className={`${T_BODY} font-medium text-foreground mt-4 sm:mt-5`}>
            Theo thời gian, khoảng cách giữa cuộc sống bạn đang có và cuộc sống bạn thật sự muốn có có thể ngày một lớn hơn.
          </p>
          <p className={`${T_EMPHASIS} mt-3 sm:mt-4 text-gradient-gold`}>
            Khi một cách tự bảo vệ đã trở nên quen thuộc, bạn có thể khó nhìn thấy những lựa chọn khác đang mở ra trước mình.
          </p>
        </motion.div>

        {/* ── Tree metaphor (text only — the tree image already lives in Hero) ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={BLOCK_GAP}
        >
          <div className={`text-center max-w-2xl mx-auto ${LINE_GAP}`}>
            <p className={`${T_QUOTE} text-foreground`}>Hãy hình dung cuộc đời bạn như một cái cây.</p>
            <p className={`${T_BODY} text-foreground/80`}>
              Công việc, các mối quan hệ và những lựa chọn mỗi ngày giống như phần thân và lá mà mọi người nhìn thấy. Điều nâng đỡ những gì mọc lên<br />{' '}
              <strong className="text-gradient-gold">là bộ rễ nằm bên dưới.</strong>
            </p>
            <p className={`${T_QUOTE} text-foreground`}>Những niềm tin và cách tự bảo vệ bạn từng học được cũng có thể âm thầm định hình cách bạn <span className="whitespace-nowrap">bước đi hôm nay.</span></p>
          </div>
        </motion.div>

        {/* ── Roots comparison ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={BLOCK_GAP}
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/20 mb-6">
              <img
                src={rootsCompareImage}
                alt="Minh họa hai bộ rễ cây, tượng trưng cho Rễ Mới và Rễ Cũ"
                className="w-full h-auto"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
              <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/30">
                <p className={`${T_LABEL} text-primary`}>Rễ Mới</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-destructive/10 border border-destructive/30">
                <p className={`${T_LABEL} text-destructive`}>Rễ Cũ</p>
              </div>
            </div>

            <p className={`text-center ${T_BODY} italic text-muted-foreground`}>
              Rễ cũ mang theo những cách bạn từng dùng để tự bảo vệ mình.
              <br />
              Rễ mới lớn dần khi bạn xây lại sự vững vàng bên trong.
            </p>
          </div>
        </motion.div>

        {/* ── Two-column check ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30">
            <h3 className={`${T_SUBHEAD} text-primary mb-5`}>Khi lựa chọn từ sự vững vàng</h3>
            <ul className={LINE_GAP}>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Quyết định từ sự bình an.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Dám nói điều mình thật sự nghĩ.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Tin vào lựa chọn của mình hơn.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Dám thử điều mới.</span>
                <span className={`${T_BODY} text-foreground/80`}>Cho phép mình thay đổi.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-destructive/20 to-destructive/5 border-2 border-destructive/30">
            <h3 className={`${T_SUBHEAD} text-destructive mb-5`}>
              Khi phản ứng cũ dẫn lối
            </h3>
            <ul className={LINE_GAP}>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Dễ chần chừ.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Dễ làm hài lòng người khác.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Thường xuyên tự nghi ngờ.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1">•</span>
                <span className={`${T_BODY} text-foreground/80`}>Ngại bước vào điều chưa quen thuộc.</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* ── Bridge to Solution ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-4xl mx-auto text-center mt-12 sm:mt-16"
        >
          <p className={`${T_BODY} text-foreground/80 mb-2 lg:whitespace-nowrap`}>
            Nếu bạn nhận ra mình trong một vài điều trên, hãy bắt đầu với một khoảnh khắc cụ thể.
          </p>
          <p className={`${T_QUOTE} text-foreground mb-2 lg:whitespace-nowrap`}>
            <strong className="font-bold">Thử nhớ lại lúc bạn chần chừ, im lặng hoặc gật đầu dù muốn từ chối.</strong>
          </p>
          <p className={`${T_QUOTE} text-foreground mb-2 lg:whitespace-nowrap`}>
            <strong className="font-bold">
              Lúc đó, bạn đang cố bảo vệ điều gì?
              <br />
              Bạn đã quen phải làm gì để giữ điều đó?
            </strong>
          </p>
          <div className="max-w-2xl mx-auto">
            <p className={`${T_EMPHASIS} mt-3 sm:mt-4 text-gradient-gold`}>
              Đó là điểm bắt đầu để Trở Về Gốc Rễ.
            </p>

            <p className={`${T_BODY} text-foreground mt-5 sm:mt-6`}>
              Trong hành trình 7 ngày của Beyond Fear, <strong className="text-foreground">Inner Safety Method™</strong> giúp bạn nhìn lại những phản ứng ấy và từng bước xây lại sự vững vàng bên trong.
            </p>
            <p className={`${T_BODY} text-foreground/80 mt-2`}>
              Bạn sẽ thực hành theo từng bước.
            </p>
            <p className={`${T_BODY} font-medium text-gradient-gold mt-2`}>
              Nhận biết phản ứng cũ → Hiểu điều nằm bên dưới → Nhìn lại luật cũ → Xây lại sự vững vàng → Lựa chọn và hành động khác đi
            </p>
            {/* CTA continues directly off the line above — same container,
                same fade-in, no new background or card boundary. */}
            <InlineCTA
              headline="Bắt đầu khóa học BEYOND FEAR™  — ngay hôm nay."
              subtext="Khoảng 30–45 phút mỗi ngày, trong 7 ngày."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
