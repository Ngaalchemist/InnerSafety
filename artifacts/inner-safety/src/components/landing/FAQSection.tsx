import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: '“Vòng lặp sinh tồn” trong Beyond Fear có nghĩa là gì?',
    answer: 'Trong Beyond Fear, “vòng lặp sinh tồn” là cách gọi cho những khuôn mẫu suy nghĩ, phản ứng và lựa chọn có xu hướng lặp lại, đặc biệt khi chúng ta đối diện với điều chưa chắc chắn hoặc không quen thuộc. Đây không phải thuật ngữ chẩn đoán tâm lý. Beyond Fear là chương trình giáo dục phát triển cá nhân giúp bạn quan sát những khuôn mẫu này và thực hành những lựa chọn có ý thức hơn.'
  },
  {
    question: 'Khóa học này phù hợp với ai?',
    answer: 'Khóa học phù hợp với những người đã dành thời gian phát triển bản thân nhưng vẫn nhận thấy mình thường quay lại những lựa chọn quen thuộc — như trì hoãn, tự nghi ngờ, làm hài lòng người khác hoặc khó quyết định trước những thay đổi quan trọng. Beyond Fear được thiết kế như một hành trình giáo dục giúp bạn hiểu rõ hơn các khuôn mẫu đó và thực hành cách lựa chọn khác.'
  },
  {
    question: 'Tôi không có nhiều kinh nghiệm thiền hay tâm linh, có học được không?',
    answer: 'Hoàn toàn được. Khóa học không yêu cầu kiến thức nền về thiền hay tâm linh. Nội dung được trình bày theo từng bước và tập trung vào quan sát, tự phản tư và thực hành trong đời sống hằng ngày.'
  },
  {
    question: 'Sau 7 ngày, tôi sẽ nhận được gì?',
    answer: 'Bạn sẽ hiểu rõ hơn những tình huống thường khiến mình chần chừ, nhận ra cách suy nghĩ, cảm xúc và niềm tin ảnh hưởng đến lựa chọn, đồng thời có một số công cụ đơn giản để tạo khoảng dừng, nhìn lại và lựa chọn có ý thức hơn.'
  },
  {
    question: 'Tôi có bao lâu để hoàn thành khóa học?',
    answer: 'Khóa học được thiết kế để hoàn thành trong 7 ngày, mỗi ngày khoảng 30–45 phút. Bạn có quyền truy cập trọn đời nên có thể học theo nhịp độ riêng và xem lại bất cứ khi nào cần.'
  },
  {
    question: 'Nếu không phù hợp, tôi có được hoàn tiền không?',
    answer: 'Có. Bạn có thể yêu cầu hoàn tiền 100% trong vòng 7 ngày nếu cảm thấy khóa học không phù hợp.'
  },
  {
    question: 'Giá 444.000đ có đúng không? Sao rẻ vậy?',
    answer: 'Đúng. Đây là mức giá hiện tại của Beyond Fear™. Bạn thanh toán một lần và nhận quyền truy cập trọn đời vào chương trình cùng các tài liệu đi kèm.'
  }
]

function FAQItem({ question, answer, index }: typeof faqs[0] & { index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="border-b border-border/30 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-4 sm:py-6 flex items-start justify-between gap-4 hover:text-primary transition-colors"
        data-testid={`faq-question-${index}`}
      >
        <span className="text-base sm:text-lg md:text-xl font-serif font-semibold text-foreground">
          {question}
        </span>
        <ChevronDown 
          className={`w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-4 sm:pb-6 text-sm sm:text-base text-foreground/80 leading-relaxed">
          {answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function FAQSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="faq" ref={sectionRef} className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gradient-gold mb-4 sm:mb-6">
            Câu Hỏi Thường Gặp
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
