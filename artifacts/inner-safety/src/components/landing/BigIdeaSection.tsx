import { motion, useReducedMotion } from 'framer-motion';

const BG_SRC = '/big_idea_background.webp';
const loops = ['Trì hoãn', 'Tự nghi ngờ', 'Kiểm soát', 'Làm hài lòng', 'Thu mình', 'Quay về điều quen thuộc'];

export function BigIdeaSection() {
  const reduced = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#090611] text-[#F3EEE5]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <img src={BG_SRC} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute right-0 top-[8%] -z-10 hidden h-[84%] w-[54%] object-cover object-right opacity-25 lg:block" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 45%), linear-gradient(180deg, transparent, #000 15%, #000 85%, transparent)', maskComposite: 'intersect' }} />
      <motion.div initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .6 }} className="mx-auto max-w-[1200px] px-6 py-[72px] sm:px-10 lg:px-12 lg:py-[120px]">
        <div className="max-w-[750px] lg:w-[65%]">
          <p className="mb-5 text-xs font-semibold tracking-[.2em] text-[#CBB68F]">01 / ĐIỀU BẠN CHƯA NHÌN THẤY</p>
          <h2 className="text-[clamp(2rem,4.3vw,3.8rem)] font-medium leading-[1.22] tracking-[-.025em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>BẠN KHÔNG THIẾU<br className="hidden sm:block" /> KIẾN THỨC.</h2>
          <p className="mt-7 max-w-xl text-base leading-[1.85] text-[#D1C9C0]">Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu về tiềm thức, năng lượng, manifestation.</p>
          <p className="mt-5 max-w-xl text-xl font-medium leading-relaxed text-[#F3EEE5] sm:text-2xl">Nhưng hiểu rất nhiều không đồng nghĩa với việc bạn có thể lựa chọn khác đi một cách tự nhiên.</p>
          <p className="mt-5 max-w-xl text-base leading-[1.85] text-[#D1C9C0]">Bởi vì bên dưới những gì bạn hiểu bằng lý trí, những cách phản ứng cũ vẫn có thể âm thầm điều khiển lựa chọn của bạn:</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-0 border-t border-white/10 sm:grid-cols-3">{loops.map(item => <li key={item} className="border-b border-white/10 py-3 text-sm leading-relaxed text-[#D1C9C0]"><span className="mr-2 text-[#CBB68F]" aria-hidden="true">·</span>{item}</li>)}</ul>
          <div className="mt-12 border-l border-[#CBB68F]/60 pl-5 sm:pl-8">
            <p className="text-sm text-[#B9AFC0]">Tôi gọi đó là</p>
            <h3 className="mt-2 text-[clamp(1.5rem,3.2vw,2.7rem)] font-semibold leading-snug tracking-tight text-[#CBB68F]">SINH TỒN CHẠY NGẦM</h3>
            <blockquote className="mt-6 max-w-xl text-base leading-[1.85] text-[#F3EEE5] sm:text-lg">Có thể vấn đề không phải bạn cần học thêm. Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.</blockquote>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

