import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, AlertCircle, Waves, Flame, BrainCircuit, Compass, Sunrise } from 'lucide-react';
import goldenRootsImage from '@assets/b7c36e0667cc4b981650a080f50a5cc8_1785305788815.jpg';

const layers = [
  {
    icon: Waves,
    stage: 'NHẬN BIẾT',
    title: 'Nhận biết phản ứng cũ',
    text: 'Để ý điều vừa xảy ra và cách bạn phản ứng. Bạn có thể gật đầu ngay, im lặng, trì hoãn hoặc quay về một lựa chọn quen thuộc.'
  },
  {
    icon: Flame,
    stage: 'THẤU HIỂU',
    title: 'Hiểu điều nằm bên dưới',
    text: 'Nhìn lại cảm xúc và trải nghiệm gắn với phản ứng ấy. Lúc đó, bạn đang cố giữ điều gì, chẳng hạn như sự hòa thuận, cảm giác thuộc về hay sự yên ổn?'
  },
  {
    icon: BrainCircuit,
    stage: 'NHÌN LẠI',
    title: 'Nhìn lại luật cũ',
    text: 'Gọi tên điều bạn đã quen tin là mình phải làm để giữ điều quan trọng. Xem luật ấy còn phù hợp với tình huống hiện tại đến đâu.'
  },
  {
    icon: Compass,
    stage: 'XÂY LẠI',
    title: 'Xây lại sự vững vàng',
    text: 'Tập tạo một khoảng dừng khi phản ứng cũ xuất hiện để nhận ra mình đang cần gì, coi trọng điều gì và muốn đáp lại ra sao.'
  },
  {
    icon: Sunrise,
    stage: 'BƯỚC TỚI',
    title: 'Lựa chọn và hành động khác đi',
    text: 'Chọn một bước vừa sức để thử trong đời sống, như xin thêm thời gian, nói rõ một nhu cầu hoặc bắt đầu việc bạn đã trì hoãn.'
  }
];

const outcomes = [
  'Nói rõ điều mình thật sự nghĩ hoặc cần.',
  'Giữ được sự rõ ràng khi gặp áp lực.',
  'Chốt một quyết định khi đã có đủ thông tin.',
  'Bắt đầu theo đuổi điều mình thật sự mong muốn.'
];

const oldRules = [
  'Mình phải chuẩn bị thật kỹ rồi mới được bắt đầu.',
  'Muốn giữ hòa khí, mình phải đồng ý.',
  'Mình chỉ nên lên tiếng khi chắc chắn không sai.'
];

const protectivePatterns = [
  'Tỏ ra ổn để tránh làm người khác lo.',
  'Gật đầu ngay để giữ hòa khí.',
  'Chuẩn bị thêm để thấy yên tâm hơn.'
];
const alternativeResponses = [
  'Gọi tên cảm xúc và nhu cầu của mình.',
  'Xin thêm thời gian trước khi trả lời.',
  'Thử một bước nhỏ khi đã đủ sẵn sàng.'
];

export function SolutionSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 lg:py-32 relative font-sans">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading — kept in serif to match other section titles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.2] py-[0.08em] text-gradient-gold mb-4 sm:mb-6">
            KHÁM PHÁ INNER SAFETY METHOD™
          </h2>
          <p className="max-w-5xl mx-auto mb-4 text-lg sm:text-xl md:text-2xl font-sans text-foreground text-balance lg:whitespace-nowrap">
            <strong className="font-bold">Trở Về Gốc Rễ bắt đầu từ một khoảnh khắc bạn muốn <span className="whitespace-nowrap">lựa chọn khác đi.</span></strong>
          </p>
          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed font-sans text-foreground/80 text-balance">
            Inner Safety Method™ là phương pháp bạn sẽ thực hành trong 7 ngày của Beyond Fear. Bạn sẽ nhìn rõ những phản ứng từng giúp mình tự bảo vệ, hiểu vì sao chúng vẫn xuất hiện và từng bước xây lại sự vững vàng để có thêm lựa chọn trong những tình huống <span className="whitespace-nowrap">quen thuộc.</span>
          </p>
        </motion.div>

        {/* Golden roots image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-4xl mx-auto mb-12 sm:mb-16"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-primary/30">
            <img
              src={goldenRootsImage}
              alt="Bộ rễ vàng phát sáng tượng trưng cho sự vững vàng bên trong"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Protective patterns and alternative responses */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-10"
        >
          <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-destructive/15 to-destructive/5 border-2 border-destructive/25">
            <p className="text-sm sm:text-base font-bold uppercase tracking-wide text-destructive mb-4">
              Những cách tự bảo vệ quen thuộc
            </p>
            <ul className="space-y-3">
              {protectivePatterns.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-1" />
                  <span className="text-sm sm:text-base text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border-2 border-primary/25">
            <p className="text-sm sm:text-base font-bold uppercase tracking-wide text-primary mb-4">
              Những cách bạn có thể tập đáp lại
            </p>
            <ul className="space-y-3">
              {alternativeResponses.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <span className="text-sm sm:text-base text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* One-line bridge — locks what the image means before explaining why it works */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-center text-base sm:text-lg text-foreground/80 leading-relaxed mb-12 sm:mb-16"
        >
          Khi <span className="text-primary font-semibold">Trở Về Gốc Rễ</span>, bạn nhìn lại những trải nghiệm, niềm tin và cách tự bảo vệ đã hình thành theo thời gian. Những điều ấy giúp bạn hiểu vì sao mình vẫn phản ứng theo cách cũ, ngay cả khi hoàn cảnh đã thay đổi.
        </motion.p>

        {/* Example of an old rule in action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="max-w-3xl mx-auto mb-8 sm:mb-10"
        >
          <div className="rounded-2xl border border-primary/20 bg-card/40 backdrop-blur-sm p-6 sm:p-8 text-center space-y-3">
            <p className="text-sm sm:text-base font-semibold tracking-wide uppercase text-primary">
              Một tình huống quen thuộc
            </p>
            <p className="text-xl sm:text-2xl font-medium text-foreground leading-snug">
              Bạn vừa nói “được” dù thật lòng muốn từ chối.
            </p>
            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed pt-2">
              Có thể bạn đã quen đồng ý ngay để giữ hòa khí. Khi nhận ra điều mình đang cố gìn giữ, bạn có thể dành cho mình một khoảng dừng.
              <br className="hidden sm:block" />
              Lần tới, bạn có thể thử nói{' '}
              <span className="text-primary font-semibold">“Để mình xem lại rồi trả lời bạn nhé.”</span>
            </p>
          </div>
        </motion.div>

        {/* Examples of old rules */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-12 sm:mb-16"
        >
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-4">
            Luật cũ có thể hiện lên qua những câu bạn thường tự nhủ.
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4">
            {oldRules.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-destructive/10 border border-destructive/25 text-sm text-foreground/80"
              >
                <AlertCircle className="w-3.5 h-3.5 text-destructive" />
                {item}
              </span>
            ))}
          </div>
          <p className="text-base sm:text-lg text-foreground/80 italic">
            Bạn có thể bắt đầu bằng việc để ý câu nào thường xuất hiện khi mình đứng trước một lựa chọn.
          </p>
        </motion.div>

        {/* Core explanation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl mx-auto space-y-6 sm:space-y-8 text-base sm:text-lg text-foreground/80 leading-relaxed mb-12 sm:mb-16"
        >
          <p className="text-xl sm:text-2xl font-semibold text-foreground text-center">
            Bắt đầu từ một tình huống đang lặp lại trong đời sống.
          </p>

          <p className="text-center">
            Qua các bài học và bài thực hành trong 7 ngày, bạn sẽ nhìn lại điều đã xảy ra, thử một cách đáp lại khác và để ý điều gì giúp mình vững vàng hơn.
          </p>

          <div className="pt-6 sm:pt-8 border-t border-border/30 space-y-6">
            <p className="text-lg sm:text-xl text-center text-foreground/80">
              Khi sự vững vàng bên trong dần lớn lên,
              <br className="hidden sm:block" />
              bạn có thể thấy mình có thêm khoảng trống để làm những điều sau.
            </p>

            <ul className="space-y-3 max-w-xl mx-auto">
              {outcomes.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  className="flex items-start gap-3 text-foreground"
                >
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </span>
                  <span className="text-base sm:text-lg font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* 5-layer framework — an ordered flow, not a grid of loose techniques.
            Every hypnosis/somatic/belief-work tool from the curriculum sits
            inside one of these 5 stages, so Inner Safety Method™ reads as
            one coherent method rather than a list of modalities. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-center text-lg sm:text-xl font-medium text-foreground mb-2">
            Inner Safety Method™ qua 5 bước thực hành
          </p>
          <p className="text-center text-sm sm:text-base text-foreground/60 mb-8 sm:mb-10">
           Bạn có thể đi qua cả 5 bước với cùng một tình huống để tìm ra một hành động cụ thể cho lần tới.
          </p>

          <div className="relative space-y-6 sm:space-y-8">
            {/* connecting line */}
            <div
              className="absolute left-6 sm:left-7 top-6 bottom-6 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent"
              aria-hidden="true"
            />
            {layers.map((layer, idx) => (
              <motion.div
                key={layer.stage}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + idx * 0.12 }}
                className="relative flex items-start gap-4 sm:gap-5"
                data-testid={`method-layer-${idx}`}
              >
                <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <layer.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
                </div>
                <div className="pt-1 sm:pt-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary mb-0.5">
                    {idx + 1}. {layer.stage}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-foreground mb-1">
                    {layer.title}
                  </p>
                  <p className="text-sm text-foreground/70 leading-relaxed">{layer.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
