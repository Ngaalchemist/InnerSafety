import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import review6 from '@/assets/testimonials/review-6.jpg';
import review4 from '@/assets/testimonials/review-4.jpg';
import review2 from '@/assets/testimonials/review-2.jpg';
import review3 from '@/assets/testimonials/review-3.jpg';
import review1 from '@/assets/testimonials/review-1.jpg';
import review5 from '@/assets/testimonials/review-5.jpg';

const reviews = [
  {
    src: review4,
    alt: 'Ảnh chụp chia sẻ của học viên Thanh Hằng sau khi áp dụng bài thực hành Ngày 2.',
    name: 'Thanh Hằng',
    caption: 'Chia sẻ về việc áp dụng bài thực hành Ngày 2.'
  },
  {
    src: review2,
    alt: 'Ảnh chụp chia sẻ của học viên Hải Yến sau một bài thực hành quan sát cảm xúc.',
    name: 'Hải Yến',
    caption: 'Chia sẻ trải nghiệm sau một bài thực hành quan sát cảm xúc.'
  },
  {
    src: review3,
    alt: 'Ảnh chụp chia sẻ của học viên Ngọc Mai về những thay đổi cô nhận thấy sau khi thực hành.',
    name: 'Ngọc Mai',
    caption: 'Chia sẻ về những thay đổi cô nhận thấy trong cách nhìn và phản ứng.'
  },
  {
    src: review1,
    alt: 'Ảnh chụp chia sẻ của học viên Thùy Dương về trải nghiệm kết nối với bản thân sau khi thực hành.',
    name: 'Thùy Dương',
    caption: 'Chia sẻ về sự kết nối với bản thân sau khi thực hành.'
  },
  {
    src: review6,
    alt: 'Ảnh chụp chia sẻ của học viên Minh Anh về cảm nhận lớn nhất sau hành trình Beyond Fear.',
    name: 'Minh Anh',
    caption: 'Chia sẻ về cảm nhận lớn nhất sau hành trình.'
  },
  {
    src: review5,
    alt: 'Ảnh chụp chia sẻ của học viên Thanh Thủy sau một buổi thực hành trong chương trình.',
    name: 'Thanh Thủy',
    caption: 'Chia sẻ về trải nghiệm sau một buổi thực hành.'
  }
];

function ReviewCard({
  src,
  alt,
  name,
  caption,
  delay,
  isInView
}: {
  src: string;
  alt: string;
  name: string;
  caption: string;
  delay: number;
  isInView: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="
        rounded-xl overflow-hidden
        border border-primary/30
        bg-[#160F1C]/60
        p-3 sm:p-4
        transition-colors duration-300
        hover:border-primary/50
      "
      data-testid="testimonial-card"
    >
      <div className="flex items-center justify-center min-h-[160px] sm:min-h-[185px] lg:min-h-[205px]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block w-auto max-w-full h-auto max-h-[290px] rounded-lg"
        />
      </div>

      <div className="border-t border-primary/20 mt-3 pt-3">
        <p className="font-serif font-semibold text-lg sm:text-xl text-primary leading-tight">
          {name}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-foreground/68 leading-relaxed">
          {caption}
        </p>
      </div>
    </motion.article>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative pt-20 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      <div
        className="
          absolute inset-0 pointer-events-none
          bg-[radial-gradient(circle_at_50%_0%,rgba(172,119,191,0.07),transparent_34%),linear-gradient(to_bottom,transparent,rgba(20,12,25,0.28),transparent)]
        "
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto mb-8 sm:mb-10"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
            <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-primary/70" />
            <span className="text-primary text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase">
              Beyond Fear™
            </span>
            <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-primary/70" />
          </div>

          <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gradient-gold leading-[1.08]">
            Học Viên Nói Gì Sau Khi
            <br className="hidden sm:block" />
            {' '}Trải Nghiệm Beyond Fear?
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-foreground/68 max-w-3xl mx-auto sm:whitespace-nowrap">
            Chia sẻ chân thực từ những học viên đã trải nghiệm và thực hành cùng Beyond Fear™.
          </p>
        </motion.header>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-4 sm:gap-5">
          {reviews.map((item, idx) => (
            <ReviewCard
              key={item.src}
              src={item.src}
              alt={item.alt}
              name={item.name}
              caption={item.caption}
              delay={idx * 0.07}
              isInView={isInView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center mt-10 sm:mt-12 lg:mt-14"
        >
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent to-primary/60" />
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-gradient-gold font-semibold whitespace-nowrap">
              500+ phiên đồng hành 1:1
            </p>
            <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent to-primary/60" />
          </div>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-foreground/70">
            Một phương pháp được hình thành từ trải nghiệm thực tế.
          </p>

          <a
            href="#final-cta"
            className="
              inline-flex items-center justify-center gap-3
              mt-7 sm:mt-8
              min-h-14 px-9 sm:px-12
              rounded-full
              bg-gradient-to-r from-[#F7C64D] via-[#F3B85D] to-[#D6A3E8]
              text-[#1B1320] font-bold text-sm sm:text-base
              shadow-[0_12px_30px_rgba(245,197,96,0.14)]
              transition-transform duration-300
              hover:-translate-y-0.5
              focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70
            "
          >
            TÔI MUỐN THAM GIA NGAY
            <span aria-hidden="true">→</span>
          </a>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-6 max-w-4xl mx-auto">
            {[
              ['Học online', 'mọi lúc, mọi nơi'],
              ['Truy cập ngay', 'sau khi đăng ký'],
              ['Hoàn tiền 7 ngày', 'nếu không phù hợp'],
              ['Cộng đồng riêng', 'truy cập bất cứ lúc nào'],
              ['Bài học ngắn gọn', 'dễ hiểu, dễ áp dụng'],
            ].map(([title, sub]) => (
              <div key={title} className="text-center">
                <p className="text-sm sm:text-base font-semibold text-foreground">
                  {title}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-foreground/55 leading-relaxed">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
