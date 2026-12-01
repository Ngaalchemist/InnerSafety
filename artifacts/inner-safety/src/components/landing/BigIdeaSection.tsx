import type { CSSProperties } from "react";
import {
  Hourglass,
  CircleHelp,
  Settings,
  Users,
  ShieldCheck,
  RefreshCw,
  BookOpen,
  Flower2,
  Infinity as InfinityIcon,
} from "lucide-react";

/**
 * Ảnh nền: lưu file big_idea_background.webp vào
 * artifacts/inner-safety/public/big_idea_background.webp
 */
const BG_SRC = "/big_idea_background.webp";

const SERIF = "'Noto Serif Display', 'Noto Serif', Georgia, serif";

const journey = [
  { icon: BookOpen, text: "Đã thiền" },
  { icon: Flower2, text: "Đã chữa lành" },
  { icon: InfinityIcon, text: "Đã hiểu về niềm tin, tiềm thức, năng lượng, manifestation..." },
];

const loops = [
  { icon: Hourglass, label: "Trì hoãn" },
  { icon: CircleHelp, label: "Tự nghi ngờ" },
  { icon: Settings, label: "Kiểm soát" },
  { icon: Users, label: "Làm hài lòng" },
  { icon: ShieldCheck, label: "thu mình" },
  { icon: RefreshCw, label: "Quay về điều quen thuộc" },
];

const goldLine = "linear-gradient(90deg, transparent, #f7c14e 25%, #fff0c2 50%, #f7c14e 75%, transparent)";

/** Viền vàng chuyển tím, nền tối trong suốt */
const glowFrame: CSSProperties = {
  border: "1.5px solid transparent",
  background:
    "linear-gradient(rgba(36,10,44,.82), rgba(36,10,44,.82)) padding-box, linear-gradient(110deg, #f6c451, #a8548f 50%, #f6c451) border-box",
  boxShadow: "0 0 22px rgba(246,196,81,.35), inset 0 0 18px rgba(246,196,81,.14)",
};

export function BigIdeaSection() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#12061f] text-white lg:[font-size:clamp(9px,min(calc(100svh/51),1.15vw),20px)]"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Display:wght@500;600;700&display=swap');`}</style>

      {/* ===== Nền ===== */}
      <img
        src={BG_SRC}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center] opacity-35 lg:inset-auto lg:inset-y-0 lg:right-0 lg:h-full lg:w-auto lg:max-w-none lg:opacity-100 lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_35%)] lg:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_35%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 18% 55%, rgba(126,52,150,.32), transparent 70%), radial-gradient(45% 35% at 40% 100%, rgba(214,120,90,.2), transparent 70%), linear-gradient(90deg, rgba(18,6,31,.88) 0%, rgba(18,6,31,.72) 40%, rgba(18,6,31,.2) 58%, transparent 70%)",
        }}
      />

      {/* ===== Nội dung ===== */}
      <div className="relative w-full px-5 py-10 sm:px-10 lg:px-12 lg:py-[1.2em]">
        <div className="mx-auto max-w-[1280px]">
          <div className="lg:w-[58%]">
            {/* Tiêu đề */}
            <h2
              className="text-[clamp(1.8rem,8vw,2.8rem)] font-semibold leading-[1.25] text-[#fff1dc] [text-shadow:0_0_24px_rgba(255,196,120,.4)] lg:text-[2.9em]"
              style={{ fontFamily: SERIF }}
            >
              BẠN KHÔNG THIẾU <br className="hidden lg:block" />
              KIẾN THỨC.
            </h2>
            <div aria-hidden className="mt-2 h-[2px] w-3/4 lg:mt-[.4em]" style={{ background: goldLine, boxShadow: "0 0 12px rgba(246,196,81,.7)" }} />

            <p className="mt-4 text-base font-semibold lg:mt-[.7em] lg:text-[1.15em]">Có thể bạn đã đọc rất nhiều.</p>
            <ul className="mt-2 space-y-2 lg:mt-[.45em] lg:space-y-[.4em]">
              {journey.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm sm:text-base lg:gap-[1em] lg:text-[1.05em]">
                  <Icon aria-hidden className="h-6 w-6 shrink-0 text-[#ffd0a0] drop-shadow-[0_0_6px_rgba(255,160,110,.8)] lg:h-[1.7em] lg:w-[1.7em]" strokeWidth={1.5} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-l-2 border-[#f6c451]/80 pl-4 text-base leading-relaxed lg:mt-[.8em] lg:pl-[1.1em] lg:text-[1.1em] lg:leading-[1.5]">
              <p>Nhưng đôi khi...</p>
              <p className="font-bold text-[#ffd36b]">
                biết mình cần làm gì không đồng nghĩa với việc <br className="hidden lg:block" />
                mình có thể làm được điều đó một cách dễ dàng.....
              </p>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base lg:mt-[.7em] lg:text-[1.05em] lg:leading-[1.5]">
              Bởi vì dưới những gì bạn hiểu bằng lý trí vẫn có thể tồn tại <br className="hidden lg:block" />
              những cách phản ứng cũ:
            </p>

            {/* 6 biểu hiện */}
            <ul className="mt-4 grid grid-cols-3 gap-2 lg:mt-[.7em] lg:grid-cols-6 lg:gap-[.5em]">
              {loops.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl px-1 py-3 text-center lg:h-[5.8em] lg:gap-[.4em] lg:rounded-[1.1em] lg:py-0"
                  style={{
                    border: "1px solid rgba(240,150,170,.45)",
                    background: "linear-gradient(180deg, rgba(120,40,110,.4), rgba(60,18,70,.55))",
                    boxShadow: "0 0 14px rgba(214,100,170,.28), inset 0 0 14px rgba(255,150,160,.14)",
                  }}
                >
                  <Icon aria-hidden className="h-7 w-7 text-[#ffd0a0] drop-shadow-[0_0_8px_rgba(255,150,120,.9)] lg:h-[2em] lg:w-[2em]" strokeWidth={1.4} />
                  <span className="text-xs leading-tight sm:text-sm lg:text-[.9em]">{label}</span>
                </li>
              ))}
            </ul>

            {/* Cú reveal */}
            <div className="mt-5 text-center lg:mt-[.7em]">
              <p className="text-sm sm:text-base lg:text-[1.1em]">Tôi gọi đó là</p>
              <div className="mt-2 rounded-full px-3 py-2 lg:mt-[.3em] lg:py-[.25em]" style={glowFrame}>
                <p
                  className="text-[clamp(1.4rem,6.5vw,2.6rem)] font-bold leading-[1.35] text-[#ffe7b3] [text-shadow:0_0_22px_rgba(246,196,81,.85)] lg:whitespace-nowrap lg:text-[3.1em]"
                  style={{ fontFamily: SERIF }}
                >
                  SINH TỒN CHẠY NGẦM
                </p>
              </div>
            </div>
          </div>

          {/* Câu chốt */}
          <blockquote
            className="mt-6 flex items-center justify-center gap-3 rounded-[2rem] px-4 py-4 text-center lg:mt-[1em] lg:w-[76%] lg:gap-[1.5em] lg:rounded-full lg:py-[.7em]"
            style={glowFrame}
          >
            <span aria-hidden className="self-start text-5xl leading-none text-[#f6c451] lg:text-[3.6em]" style={{ fontFamily: SERIF }}>“</span>
            <p className="text-base italic leading-relaxed lg:text-[1.3em] lg:leading-[1.6]">
              <span className="block">Có thể vấn đề không phải bạn cần học thêm.</span>
              <span className="block font-semibold text-[#ffd36b]" style={{ fontFamily: SERIF }}>
                Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.
              </span>
            </p>
            <span aria-hidden className="self-end text-5xl leading-[.5] text-[#f6c451] lg:text-[3.6em] lg:leading-[.5]" style={{ fontFamily: SERIF }}>”</span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
