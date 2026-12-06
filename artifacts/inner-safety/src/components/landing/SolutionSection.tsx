import { useEffect } from 'react';
import { Eye, Search, RefreshCw, Heart, Footprints, BrainCircuit, CirclePause, HeartPulse } from 'lucide-react';
import mazeImage from '@assets/Golden_Portal_in_the_Hedge_Maze.png';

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
      className="relative bg-[#0D0817] px-4 py-16 text-[#F3ECE0] sm:px-6 sm:py-24 lg:py-[110px]"
      style={{ fontFamily: BODY_FONT }}
    >
      <div className="mx-auto max-w-[1000px] rounded-[20px] bg-[#130C16] px-5 py-10 sm:px-8 sm:py-12 lg:px-5">
        {/* ── Tiêu đề ── */}
        <div className="px-0 text-center lg:px-5">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-[#E6BE6A] sm:text-sm">
            INNER SAFETY METHOD™
          </p>
          <h2
            className="mx-auto max-w-3xl text-3xl font-bold leading-[1.3] sm:text-4xl lg:text-[44px]"
            style={{ fontFamily: BODY_FONT }}
          >
            5 bước từ phản ứng sinh tồn
            <br />
            <span className="text-[#E6BE6A]">đến lựa chọn có ý thức</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#F3ECE0] sm:text-base">
            Thay vì chỉ cố thay đổi hành vi trên bề mặt, Inner Safety Method™ giúp bạn nhìn lại những khuôn mẫu đang ảnh
            hưởng đến cách mình sống.
          </p>
        </div>

        {/* ── Ảnh + 5 bước ── */}
        <div className="mt-10 border-t border-white/15 pt-8 lg:mx-5">
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-6">
            <div className="overflow-hidden rounded-[20px] border border-white/10">
              <img
                src={mazeImage}
                alt="Một người bước đi trên lối mòn trong mê cung bụi cây hướng về cánh cổng ánh vàng"
                className="h-full max-h-[420px] w-full object-cover md:max-h-none"
                style={{ objectPosition: '50% 60%' }}
              />
            </div>

            <ol className="flex flex-col justify-between gap-5 md:gap-0">
              {steps.map((s) => (
                <li key={s.num} className="flex items-center gap-4" data-testid={`method-step-${s.num}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6BE6A]/70 text-[#E6BE6A]">
                    <s.icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-lg font-semibold leading-tight text-[#E6BE6A] sm:text-xl">
                      {s.num} — {s.title}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#F3ECE0] sm:text-[13px]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ── Bốn công cụ ── */}
        <div className="mt-10 border-t border-white/15 pt-8 lg:mx-5">
          <h3 className="mb-6 text-center text-xl font-semibold sm:text-2xl">Bốn công cụ thực hành xuyên suốt hành trình</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {tools.map((t) => (
              <li key={t.title} className="rounded-md border border-[#E6BE6A]/40 px-4 py-4">
                <t.icon aria-hidden className="mb-3 h-[18px] w-[18px] text-[#E6BE6A]" strokeWidth={1.5} />
                <p className="text-lg font-semibold leading-tight">{t.title}</p>
                <p className="mt-2 text-xs leading-snug sm:text-[13px]">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Câu kết ── */}
        <div className="mt-10 border-t border-white/15 pt-10 text-center lg:mx-5">
          <p className="mx-auto max-w-3xl text-2xl font-medium leading-snug text-[#E6BE6A] sm:text-3xl lg:text-[34px]">
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base">
            Mục tiêu là học cách không để những phản ứng cũ tiếp tục quyết định thay mình.
          </p>
        </div>
      </div>
    </section>
  );
}
