import { useEffect } from 'react';
import { Eye, Search, RefreshCw, Heart, Footprints, BrainCircuit, CirclePause, HeartPulse } from 'lucide-react';
import mazeImage from '@assets/Golden Portal in the Hedge Maze.png';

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

const steps = [
  { icon: Eye, num: '01', title: 'Nhận biết', text: 'Nhận diện những phản ứng sinh tồn quen thuộc.' },
  { icon: Search, num: '02', title: 'Thấu hiểu', text: 'Khám phá cảm xúc, nhu cầu và niềm tin phía sau.' },
  { icon: RefreshCw, num: '03', title: 'Thay đổi', text: 'Nhìn lại niềm tin cũ và thử nghiệm góc nhìn mới.' },
  { icon: Heart, num: '04', title: 'Kết nối', text: 'Trở về với giá trị và điều mình thật sự muốn.' },
  { icon: Footprints, num: '05', title: 'Bước tới', text: 'Biến nhận thức mới thành hành động cụ thể.' },
];

const tools = [
  { icon: BrainCircuit, title: 'Hypnosis hướng dẫn', text: 'Khám phá những niềm tin và khuôn mẫu bên trong.' },
  { icon: CirclePause, title: 'Tạo khoảng dừng', text: 'Tạo không gian trước khi phản ứng.' },
  { icon: HeartPulse, title: 'Kết nối cơ thể', text: 'Nhận biết cảm nhận và tín hiệu của cơ thể.' },
  { icon: RefreshCw, title: 'Củng cố niềm tin mới', text: 'Thực hành những góc nhìn phù hợp hơn.' },
];

export function SolutionSection() {
  useSectionFonts();

  return (
    <section
      className="relative bg-[#0D0817] py-20 text-[#F3ECE0] sm:py-24 lg:py-[120px]"
      style={{ fontFamily: BODY_FONT }}
    >
      <div className="mx-auto max-w-[1274px] px-5 sm:px-8 xl:px-0">
        {/* ── Tiêu đề ── */}
        <div className="text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.4em] text-[#E6BE6A] sm:text-base">
            INNER SAFETY METHOD™
          </p>
          <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.25] sm:text-5xl lg:text-[56px]">
            5 bước từ phản ứng sinh tồn
            <br />
            <span className="text-[#E6BE6A]">đến lựa chọn có ý thức</span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed sm:text-xl">
            Thay vì chỉ cố thay đổi hành vi trên bề mặt, Inner Safety Method™ giúp bạn nhìn lại những khuôn mẫu đang ảnh
            hưởng đến cách mình sống.
          </p>
        </div>

        {/* ── Ảnh + 5 bước ── */}
        <div className="mt-14 border-t border-white/15 pt-12">
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-14">
            <div className="overflow-hidden rounded-[20px] border border-white/10">
              <img
                src={mazeImage}
                alt="Một người bước đi trên lối mòn trong mê cung bụi cây hướng về cánh cổng ánh vàng"
                className="h-full max-h-[460px] w-full object-cover md:max-h-none md:min-h-[520px]"
                style={{ objectPosition: '50% 60%' }}
              />
            </div>

            <ol className="flex flex-col justify-between gap-8 md:gap-0">
              {steps.map((s) => (
                <li key={s.num} className="flex items-center gap-5" data-testid={`method-step-${s.num}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#E6BE6A]/70 text-[#E6BE6A] sm:h-16 sm:w-16">
                    <s.icon aria-hidden className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-2xl font-semibold leading-tight text-[#E6BE6A] sm:text-3xl">
                      {s.num} — {s.title}
                    </p>
                    <p className="mt-2 text-base leading-snug sm:text-lg">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ── Bốn công cụ ── */}
        <div className="mt-14 border-t border-white/15 pt-12">
          <h3 className="mb-10 text-center text-2xl font-semibold sm:text-3xl lg:text-4xl">
            Bốn công cụ thực hành xuyên suốt hành trình
          </h3>
          <ul className="grid gap-5 sm:grid-cols-2">
            {tools.map((t) => (
              <li key={t.title} className="rounded-xl border border-[#E6BE6A]/40 px-6 py-7 sm:px-8">
                <t.icon aria-hidden className="mb-5 h-7 w-7 text-[#E6BE6A]" strokeWidth={1.5} />
                <p className="text-xl font-semibold leading-tight sm:text-2xl">{t.title}</p>
                <p className="mt-3 text-base leading-snug sm:text-lg">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Câu kết ── */}
        <div className="mt-14 border-t border-white/15 pt-14 text-center">
          <p
            className="mx-auto max-w-4xl text-3xl font-medium leading-snug text-[#E6BE6A] sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <p className="mx-auto mt-6 max-w-4xl text-lg sm:text-xl" style={{ textWrap: 'balance' }}>
            Mục tiêu là học cách không để những phản ứng cũ tiếp tục quyết định thay mình.
          </p>
        </div>
      </div>
    </section>
  );
}
