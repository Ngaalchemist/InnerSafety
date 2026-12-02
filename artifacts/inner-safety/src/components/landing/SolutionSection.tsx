import { motion, useReducedMotion } from 'framer-motion';
import goldenRootsImage from '@assets/b7c36e0667cc4b981650a080f50a5cc8_1785305788815.jpg';

const layers = [
  { stage: 'NHẬN BIẾT', title: 'Nhận biết phản ứng cũ', text: 'Nhận ra điều gì thường khiến bạn chùn bước, tự nghi ngờ hoặc quay về lựa chọn quen thuộc.' },
  { stage: 'THẤU HIỂU', title: 'Hiểu điều nằm bên dưới', text: 'Nhìn lại những cảm xúc, trải nghiệm và góc nhìn cũ vẫn đang ảnh hưởng đến lựa chọn hiện tại.' },
  { stage: 'NHÌN LẠI', title: 'Nhìn lại những luật cũ', text: 'Nhận ra những niềm tin không còn phù hợp và xây dựng một cách nhìn mới về chính mình.' },
  { stage: 'XÂY DỰNG', title: 'Xây lại sự vững vàng', text: 'Kết nối lại với điều bạn thật sự muốn, giá trị của bạn và tiếng nói bên trong của chính mình.' },
  { stage: 'BƯỚC TỚI', title: 'Lựa chọn và hành động khác đi', text: 'Chọn một bước rõ ràng và bắt đầu hành động từ phiên bản vững vàng hơn của chính mình.' },
];
const outcomes = ['Dám nói điều mình thật sự nghĩ.', 'Giữ được sự rõ ràng khi gặp áp lực.', 'Ra quyết định mà không suy nghĩ mãi không thôi.', 'Theo đuổi điều mình thật sự mong muốn.'];
const stillFeelings = ['Suy nghĩ quá nhiều', 'Trì hoãn', 'Tự nghi ngờ', 'Sợ bị đánh giá'];
const notList = ['Ép bản thân phải luôn tích cực.', 'Cố tỏ ra mạnh mẽ hơn.', 'Phớt lờ hoặc chống lại nỗi sợ.'];
const isList = ['Hiểu điều gì đang thật sự giữ mình lại.', 'Nhìn rõ những niềm tin và khuôn mẫu cũ phía sau nỗi sợ.', 'Xây dựng sự vững vàng để lựa chọn và hành động khác đi.'];

export function SolutionSection() {
  const reduced = useReducedMotion();
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: reduced ? 0 : .6 } };
  return (
    <section className="border-t border-white/10 bg-[#090611] text-[#F3EEE5]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-[72px] sm:px-10 lg:px-12 lg:py-[120px]">
        <motion.header {...reveal} className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold tracking-[.2em] text-[#CBB68F]">03 / PHƯƠNG PHÁP</p>
          <h2 className="text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[1.2] tracking-[-.025em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Trở Về Gốc Rễ.</h2>
          <p className="mt-4 text-xl font-semibold text-[#CBB68F] sm:text-2xl">Inner Safety Method™</p>
          <p className="mt-5 max-w-2xl text-base leading-[1.85] text-[#D1C9C0] sm:text-lg">Một phương pháp giúp bạn nhìn rõ những gốc rễ của sinh tồn chạy ngầm, hiểu cách chúng ảnh hưởng đến lựa chọn hiện tại và từng bước xây lại sự vững vàng từ bên trong.</p>
        </motion.header>
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <motion.div {...reveal} className="self-start">
            <figure className="relative overflow-hidden rounded-[20px] border border-white/10"><img src={goldenRootsImage} alt="Bộ rễ tượng trưng cho sự vững vàng bên trong" loading="lazy" className="block w-full opacity-80" /><div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090611]/60 to-transparent" /></figure>
            <p className="mt-5 text-sm leading-[1.85] text-[#D1C9C0]">Thay vì chỉ tìm cách cảm thấy tốt hơn trong một khoảnh khắc, bạn học cách nhìn xuống bộ rễ: những niềm tin, góc nhìn và phản ứng đã hình thành theo thời gian.</p>
          </motion.div>
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[.16em] text-[#CBB68F]">FRAMEWORK / 05 BƯỚC</p>
            <h3 className="mb-3 text-2xl font-medium">Từ nhận biết đến hành động</h3>
            <p className="mb-5 text-sm leading-relaxed text-[#D1C9C0]">Các bài học và bài thực hành trong khóa học đều phục vụ một trong năm bước dưới đây.</p>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {layers.map((layer, idx) => <motion.li {...reveal} data-testid={'method-layer-' + idx} key={layer.stage} className="grid grid-cols-[38px_1fr] gap-4 py-6"><span className="text-xl font-medium tabular-nums text-[#CBB68F]">{String(idx + 1).padStart(2, '0')}</span><div><p className="text-xs font-medium tracking-[.12em] text-[#CBB68F]">{layer.stage}</p><h4 className="mt-2 text-lg font-semibold">{layer.title}</h4><p className="mt-2 text-sm leading-[1.8] text-[#D1C9C0] sm:text-base">{layer.text}</p></div></motion.li>)}
            </ol>
          </div>
        </div>
        <motion.div {...reveal} className="mt-16 grid gap-9 border-t border-white/10 pt-12 sm:grid-cols-2 lg:mt-24 lg:gap-16 lg:pt-16">
          <div><h3 className="text-lg font-semibold text-[#D1C9C0]">Inner Safety Method™ không giúp bạn...</h3><ul className="mt-4 space-y-3">{notList.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#D1C9C0]"><span aria-hidden="true" className="text-[#A49BA9]">—</span>{item}</li>)}</ul></div>
          <div className="border-t border-white/10 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0"><h3 className="text-lg font-semibold text-[#CBB68F]">Inner Safety Method™ giúp bạn...</h3><ul className="mt-4 space-y-3">{isList.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#F3EEE5]"><span aria-hidden="true" className="text-[#CBB68F]">—</span>{item}</li>)}</ul></div>
        </motion.div>
        <motion.div {...reveal} className="mt-16 grid gap-8 border-t border-white/10 pt-12 lg:mt-24 lg:grid-cols-2 lg:gap-20 lg:pt-16">
          <div><h3 className="text-xl font-medium leading-relaxed">Bạn không cần loại bỏ mọi nỗi sợ để bắt đầu sống khác đi.</h3><p className="mt-4 text-base leading-[1.85] text-[#D1C9C0]">Cố chống lại nỗi sợ đôi khi có thể khiến nó trở nên mạnh hơn. Điều đó không có nghĩa là bạn yếu. Một phần trong bạn có thể vẫn tin rằng cách cũ là lựa chọn an toàn hơn.</p><p className="mt-5 text-sm leading-relaxed text-[#D1C9C0]">{stillFeelings.join(' · ')} — những phản ứng ấy có thể vẫn xuất hiện dù bạn đã cố thay đổi nhiều lần.</p></div>
          <div><h3 className="text-xl font-medium leading-relaxed text-[#CBB68F]">Khi bộ rễ dần thay đổi...</h3><p className="mt-4 text-base leading-relaxed text-[#D1C9C0]">Trong 7 ngày, bạn sẽ từng bước hiểu mình rõ hơn và tạo ra những lựa chọn mới. Bạn có thể bắt đầu thấy mình dễ dàng hơn khi:</p><ul className="mt-5 divide-y divide-white/10 border-y border-white/10">{outcomes.map(item => <li key={item} className="flex gap-3 py-3 text-sm leading-relaxed text-[#F3EEE5]"><span aria-hidden="true" className="text-[#CBB68F]">—</span>{item}</li>)}</ul></div>
        </motion.div>
      </div>
    </section>
  );
}

