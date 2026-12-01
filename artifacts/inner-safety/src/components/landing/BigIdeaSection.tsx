import type { CSSProperties } from "react";
import {
  Hourglass,
  CircleHelp,
  Settings,
  Users,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

/**
 * Ảnh nền: lưu file big_idea_background.webp vào
 * artifacts/inner-safety/public/big_idea_background.webp
 */
const BG_SRC = "/big_idea_background.webp";

const loops = [
  { icon: Hourglass, label: "Trì hoãn" },
  { icon: CircleHelp, label: "Tự nghi ngờ" },
  { icon: Settings, label: "Kiểm soát" },
  { icon: Users, label: "Làm hài lòng" },
  { icon: ShieldCheck, label: "thu mình" },
  { icon: RefreshCw, label: "Quay về điều quen thuộc" },
];

const goldLine = "linear-gradient(90deg, transparent, #f7c14e 25%, #fff0c2 50%, #f7c14e 75%, transparent)";

/** Khung phát sáng dành riêng cho cú reveal */
const revealFrame: CSSProperties = {
  border: "2px solid #ffd875",
  background: "radial-gradient(ellipse at center, rgba(190,120,40,.55), rgba(50,14,52,.9) 78%)",
  boxShadow: "0 0 18px rgba(255,210,100,.8), 0 0 55px rgba(246,196,81,.45), inset 0 0 26px rgba(255,210,100,.35)",
};

/** Màu vàng chuyển sắc giống tiêu đề Hero */
const heroGold: CSSProperties = {
  background: "linear-gradient(180deg, #ffe5a0 0%, #fdcf58 50%, #f9b51c 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

export function BigIdeaSection() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#12061f] text-white lg:[font-size:clamp(9px,min(calc(100svh/57),1.15vw),20px)]"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >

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
      <div className="relative w-full px-5 py-10 sm:px-10 lg:px-12 lg:py-[.8em]">
        <div className="mx-auto max-w-[1280px]">
          <div className="lg:w-[58%]">
            {/* Tiêu đề: câu lớn nhất, rõ nhất */}
            <h2
              className="text-[clamp(2.1rem,9.5vw,3.6rem)] pt-[.15em] font-extrabold leading-[1.25] lg:text-[4.1em] lg:leading-[1.2]"
            
              style={{ ...heroGold, filter: "drop-shadow(0 0 16px rgba(247,183,49,.35))" }}>
              BẠN KHÔNG THIẾU <br className="hidden lg:block" />
              KIẾN THỨC.
            </h2>
            <div aria-hidden className="mt-2 h-[2px] w-3/4 lg:mt-[.4em]" style={{ background: goldLine, boxShadow: "0 0 12px rgba(246,196,81,.7)" }} />

            <p className="mt-4 text-base leading-relaxed text-white/90 lg:mt-[1em] lg:text-[length:max(16px,1.2em)] lg:leading-[1.5]">
              Bạn đã đọc. Đã thiền. Đã chữa lành. <br />
              Đã hiểu về tiềm thức, năng lượng, manifestation.
            </p>

            <p className="mt-5 uppercase lg:mt-[1.1em]">
              <span className="block text-2xl font-extrabold leading-snug text-[#ffd36b] lg:text-[length:max(21px,1.9em)]">
                Nhưng hiểu rất nhiều
              </span>
              <span className="mt-1 block text-base font-semibold leading-relaxed text-white lg:mt-[.4em] lg:text-[length:max(16px,1.25em)] lg:leading-[1.45]">
                <span className="lg:block">không đồng nghĩa với việc mình có thể </span>
                <span className="lg:block">làm được điều đó một cách tự nhiên.</span>
              </span>
            </p>

            <p className="mt-5 text-base leading-relaxed text-white/90 lg:mt-[1.2em] lg:text-[length:max(15.5px,1.15em)] lg:leading-[1.45]">
              <span className="lg:block">Bởi vì dưới những gì bạn hiểu bằng lý trí vẫn có thể tồn tại </span>
              <span className="lg:block">những cách phản ứng cũ:</span>
            </p>

            {/* 6 biểu hiện */}
            <ul className="mt-4 grid grid-cols-3 gap-2 lg:mt-[1em] lg:grid-cols-6 lg:gap-[.5em]">
              {loops.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl px-1 py-3 text-center lg:min-h-[5.2em] lg:gap-[.35em] lg:rounded-[1.1em] lg:py-[.5em]"
                  style={{
                    border: "1px solid rgba(240,150,170,.45)",
                    background: "linear-gradient(180deg, rgba(120,40,110,.4), rgba(60,18,70,.55))",
                    boxShadow: "0 0 14px rgba(214,100,170,.28), inset 0 0 14px rgba(255,150,160,.14)",
                  }}
                >
                  <Icon aria-hidden className="h-7 w-7 shrink-0 text-[#ffd0a0] drop-shadow-[0_0_8px_rgba(255,150,120,.9)] lg:h-[2em] lg:w-[2em]" strokeWidth={1.4} />
                  <span className="text-sm font-medium leading-tight lg:text-[length:max(14px,1.05em)]">{label}</span>
                </li>
              ))}
            </ul>

            {/* Cú reveal: điểm sáng nhất */}
            <div className="mt-6 text-center lg:mt-[1.1em]">
              <p className="text-base lg:text-[length:max(16px,1.2em)]">Tôi gọi đó là</p>
              <div className="mt-2 rounded-full px-3 py-2 lg:mt-[.6em] lg:py-[.3em]" style={revealFrame}>
                <p
                  className="text-[clamp(1.4rem,6.5vw,2.6rem)] font-extrabold leading-[1.35] text-[#fff3c9] [text-shadow:0_0_10px_rgba(255,214,110,1),0_0_32px_rgba(246,196,81,.9)] lg:whitespace-nowrap lg:text-[3.4em]"
                >
                  SINH TỒN CHẠY NGẦM
                </p>
              </div>
            </div>

            {/* Câu chốt: không khung */}
            <blockquote className="mt-6 flex justify-center gap-2 text-center lg:mt-[1em] lg:gap-[.8em]">
              <span aria-hidden className="self-start text-4xl leading-none text-[#f6c451]/80 lg:text-[2.6em]">“</span>
              <p className="text-base italic leading-relaxed text-white lg:text-[length:max(16px,1.2em)] lg:leading-[1.5]">
                <span className="block">Có thể vấn đề không phải bạn cần học thêm.</span>
                <span className="block">Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.</span>
              </p>
              <span aria-hidden className="self-end text-4xl leading-[.5] text-[#f6c451]/80 lg:text-[2.6em] lg:leading-[.5]">”</span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
