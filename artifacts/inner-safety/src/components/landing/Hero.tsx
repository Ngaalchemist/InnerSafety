import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import cosmicTreeBg from '@assets/cay_hoang_hon.jpg';

const quickFacts = ['Truy cập trọn đời', 'Học mọi lúc, mọi nơi', 'Không cần kinh nghiệm'];
const trust = ['Truy cập ngay sau đăng ký', 'Hoàn tiền 7 ngày nếu không phù hợp', 'Cộng đồng riêng', 'Bài học ngắn, dễ áp dụng'];

export function Hero() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (document.getElementById('beyond-fear-editorial-fonts')) return;
    const link = document.createElement('link');
    link.id = 'beyond-fear-editorial-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);
  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  return (
    <section className="relative isolate overflow-hidden bg-[#090611] text-[#F3EEE5]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      <img src={cosmicTreeBg} alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-20 h-[52%] w-full object-cover object-right opacity-60 sm:h-[75%] lg:h-full lg:w-[76%] lg:opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,6,17,.35)_0%,rgba(9,6,17,.86)_35%,#090611_70%)] lg:bg-[linear-gradient(90deg,#090611_0%,#090611_24%,rgba(9,6,17,.93)_40%,rgba(9,6,17,.42)_67%,rgba(9,6,17,.15)_100%),linear-gradient(0deg,#090611_0%,transparent_35%)]" />
      <nav className="relative border-b border-white/10 bg-[#090611]/70">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-12">
          <span className="text-xs font-semibold uppercase tracking-[.2em] text-[#CBB68F] sm:text-sm">Beyond Fear™</span>
          <button type="button" onClick={scrollToCTA} data-testid="button-nav-cta" className="inline-flex items-center gap-2 border-b border-[#CBB68F]/60 py-2 text-xs font-semibold text-[#F3EEE5] transition-colors hover:text-[#CBB68F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CBB68F]">Đăng ký ngay <ArrowRight size={14} aria-hidden="true" /></button>
        </div>
      </nav>
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .65 }} className="mx-auto max-w-[1200px] px-6 pb-16 pt-20 sm:px-10 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="max-w-[700px] lg:w-[65%]">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#D1C9C0]">
            <span className="flex gap-1 text-[#CBB68F]" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}</span>
            <span>4.9/5 từ hơn 500 khách hàng</span>
          </div>
          <h1 className="leading-[1.18]">
            <span className="mb-5 block text-sm font-semibold tracking-[.23em] text-[#CBB68F]">BEYOND FEAR™</span>
            <span className="block text-[clamp(2rem,4.5vw,3.85rem)] font-medium tracking-[-.035em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>7 NGÀY BƯỚC RA KHỎI <span className="block text-[#CBB68F]">VÒNG LẶP SINH TỒN</span></span>
          </h1>
          <div className="mt-7 max-w-[580px] space-y-4 text-sm leading-[1.85] text-[#D1C9C0] sm:text-base">
            <p>Bạn có thể đã hiểu rất nhiều về bản thân — nhưng vẫn trì hoãn, tự nghi ngờ, muốn kiểm soát hoặc quay về điều quen thuộc mỗi khi đứng trước một bước đi mới.</p>
            <p>Beyond Fear là hành trình 7 ngày giúp bạn nhận ra những vòng lặp sinh tồn đang chạy ngầm, <strong className="font-semibold text-[#F3EEE5]">Trở Về Gốc Rễ</strong> và xây lại sự vững vàng bên trong — để lựa chọn và bước tới theo một cách khác.</p>
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[.12em] text-[#CBB68F]">INNER SAFETY METHOD™</p>
          <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-[#D1C9C0]">Hiểu phản ứng cũ, thay đổi những niềm tin giới hạn, giữ vững trước áp lực và bắt đầu hành động dù còn sợ.</p>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-white/10 pt-6">
            <span className="text-3xl font-semibold tracking-tight sm:text-4xl">444.000đ</span>
            <span className="text-sm text-[#A49BA9] line-through">1.480.000đ</span>
            <span className="text-xs font-medium text-[#CBB68F]">Tiết kiệm 70%</span>
          </div>
          <button type="button" onClick={scrollToCTA} data-testid="button-hero-cta" className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-[18px] bg-[#CBB68F] px-7 py-4 text-sm font-semibold text-[#090611] transition-colors hover:bg-[#E0C99E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CBB68F] sm:w-auto">BẮT ĐẦU KHÓA HỌC NGAY <ArrowRight size={18} aria-hidden="true" /></button>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-relaxed text-[#B9AFC0]">{quickFacts.map(item => <li key={item} className="flex items-center gap-2"><span aria-hidden="true" className="text-[#CBB68F]">·</span>{item}</li>)}</ul>
        </div>
      </motion.div>
      <div className="relative border-t border-white/10 bg-[#090611]/80">
        <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-3 px-6 py-5 text-xs leading-relaxed text-[#B9AFC0] sm:px-10 lg:grid-cols-4 lg:px-12">{trust.map(item => <li key={item} className="flex items-baseline gap-2"><span aria-hidden="true" className="text-[#CBB68F]">—</span>{item}</li>)}</ul>
      </div>
    </section>
  );
}

