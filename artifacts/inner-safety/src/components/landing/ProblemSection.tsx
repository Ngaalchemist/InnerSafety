import { motion, useReducedMotion } from 'framer-motion';
import rootsCompareImage from '@assets/3a7a118b5aaf078c4cc85f9ecc99e6fb_1785305782800.jpg';
import { InlineCTA } from './InlineCTA';

const patterns = [
  { title: '“Mình chưa đủ.”', desc: 'Bạn dễ nhìn thấy điểm mạnh của người khác, nhưng lại khắt khe hơn với chính mình.' },
  { title: '“Nếu thất bại thì sao?”', desc: 'Bạn chuẩn bị rất nhiều nhưng vẫn trì hoãn, bởi bước đi thật luôn có cảm giác rủi ro hơn việc tiếp tục chuẩn bị.' },
  { title: '“Đừng để mất điều này.”', desc: 'Bạn nhẫn nhịn, làm hài lòng hoặc thu nhỏ nhu cầu của mình để giữ một mối quan hệ, một vị trí hoặc cảm giác thuộc về.' },
  { title: '“Người khác sẽ nghĩ gì?”', desc: 'Bạn suy nghĩ rất lâu trước khi nói, trước khi xuất hiện, đăng một nội dung hoặc thể hiện điều mình thật sự nghĩ.' },
  { title: '“Ở lại có lẽ an toàn hơn.”', desc: 'Bạn ở lại với một công việc, mối quan hệ hoặc lựa chọn không còn phù hợp vì điều chưa biết có vẻ đáng sợ hơn điều quen thuộc.' },
];
const steps = ['Nhận biết phản ứng cũ', 'Hiểu điều nằm bên dưới', 'Nhìn lại những luật cũ', 'Xây lại sự vững vàng', 'Lựa chọn và hành động khác đi'];
const roots = [
  { title: 'Rễ Mới', description: 'Từng bước xây dựng sự vững vàng để dám nói điều mình nghĩ, tin vào lựa chọn và thử những điều mới.' },
  { title: 'Rễ Cũ', description: 'Những khuôn mẫu từng giúp mình tự bảo vệ: chần chừ, tự nghi ngờ, làm hài lòng và tìm về điều quen thuộc.' },
];

export function ProblemSection() {
  const reduced = useReducedMotion();
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: reduced ? 0 : .6 } };
  return (
    <section className="border-t border-white/10 bg-[#0D0817] text-[#F3EEE5]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-[72px] sm:px-10 lg:px-12 lg:py-[120px]">
        <motion.div {...reveal} className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <header>
            <p className="mb-5 text-xs font-semibold tracking-[.2em] text-[#CBB68F]">02 / NHẬN DIỆN</p>
            <h2 className="text-[clamp(2rem,4.1vw,3.5rem)] font-medium leading-[1.22] tracking-[-.025em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Sinh tồn chạy ngầm trông như thế nào trong cuộc sống?</h2>
            <p className="mt-7 text-base leading-[1.85] text-[#D1C9C0]">Không phải lúc nào nó cũng trông như một cuộc khủng hoảng. Đôi khi, bạn vẫn đi làm, chăm sóc mọi người, học hỏi và cố gắng phát triển bản thân.</p>
            <p className="mt-4 text-base leading-[1.85] text-[#D1C9C0]">Nhưng trong những khoảnh khắc quan trọng, một phần bên trong vẫn có thể kéo bạn về phía an toàn, quen thuộc và dễ kiểm soát hơn.</p>
          </header>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {patterns.map((pattern, i) => <li key={pattern.title} className="grid grid-cols-[32px_1fr] gap-4 py-5 sm:py-6"><span className="pt-1 text-xs font-medium tabular-nums text-[#CBB68F]">0{i + 1}</span><div><h3 className="text-lg font-semibold text-[#F3EEE5]">{pattern.title}</h3><p className="mt-2 text-sm leading-[1.8] text-[#D1C9C0] sm:text-base">{pattern.desc}</p></div></li>)}
          </ol>
        </motion.div>
        <motion.div {...reveal} className="mt-16 grid gap-6 border-l border-[#CBB68F]/50 pl-6 lg:mt-24 lg:grid-cols-2 lg:gap-16 lg:pl-9">
          <p className="text-xl font-medium leading-relaxed sm:text-2xl">Có nỗi sợ không phải là vấn đề. <span className="text-[#CBB68F]">Vấn đề là khi phản ứng cũ bắt đầu quyết định thay bạn.</span></p>
          <div className="space-y-4 text-base leading-[1.85] text-[#D1C9C0]"><p>Theo thời gian, khoảng cách giữa cuộc sống bạn đang có và cuộc sống bạn thật sự muốn có có thể ngày một lớn hơn.</p><p>Không phải vì bạn không đủ khả năng. Có thể một phần bên trong vẫn đang sử dụng những luật cũ để giữ bạn trong vùng quen thuộc.</p></div>
        </motion.div>
        <motion.div {...reveal} className="mt-16 grid items-center gap-8 border-t border-white/10 pt-12 lg:mt-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:pt-16">
          <div><h3 className="text-2xl font-medium leading-snug sm:text-3xl">Điều nhìn thấy chỉ là một phần của cái cây.</h3><p className="mt-5 leading-[1.85] text-[#D1C9C0]">Công việc, các mối quan hệ, những lựa chọn và hành động mỗi ngày giống như phần thân và lá. Nhưng sự vững vàng của cái cây còn đến từ bộ rễ nằm bên dưới.</p><p className="mt-4 leading-relaxed text-[#CBB68F]">Con người cũng vậy.</p></div>
          <figure><div className="overflow-hidden rounded-[20px] border border-white/10"><img src={rootsCompareImage} alt="Minh họa hai hệ thống rễ cây" loading="lazy" className="block w-full opacity-85" /></div><figcaption className="mt-5 grid grid-cols-2 gap-5">{roots.map(root => <div key={root.title}><p className="text-sm font-semibold text-[#CBB68F]">{root.title}</p><p className="mt-2 text-xs leading-relaxed text-[#D1C9C0] sm:text-sm">{root.description}</p></div>)}</figcaption></figure>
        </motion.div>
        <motion.div {...reveal} className="mt-16 border-t border-white/10 pt-12 lg:mt-24 lg:pt-16">
          <p className="text-xs font-semibold tracking-[.2em] text-[#CBB68F]">INNER SAFETY METHOD™</p>
          <h3 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Trở Về Gốc Rễ</h3>
          <p className="mt-5 max-w-2xl text-base leading-[1.85] text-[#D1C9C0]">Nếu bạn nhận ra mình trong một vài điều trên, bạn không cần ép mình mạnh mẽ hơn. Bạn có thể bắt đầu nhìn rõ những niềm tin và khuôn mẫu cũ đang ảnh hưởng đến lựa chọn của mình — rồi từng bước xây lại sự vững vàng.</p>
          <ol className="mt-8 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-5">{steps.map((step, i) => <li key={step} className="flex gap-3 text-sm leading-relaxed"><span className="text-[#CBB68F]">{String(i + 1).padStart(2, '0')}</span><span>{step}{i < steps.length - 1 && <span aria-hidden="true" className="ml-2 text-[#CBB68F]/70">→</span>}</span></li>)}</ol>
          <div className="mt-10 max-w-2xl"><InlineCTA headline="Bắt đầu khóa học BEYOND FEAR™ — ngay hôm nay." subtext="Khoảng 30–45 phút mỗi ngày, trong 7 ngày." /></div>
        </motion.div>
      </div>
    </section>
  );
}

