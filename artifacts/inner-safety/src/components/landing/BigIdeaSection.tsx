import { useEffect } from "react";
import type { CSSProperties } from "react";

/**
 * Ảnh nền: lưu file big_idea_background.webp vào
 * artifacts/inner-safety/public/big_idea_background.webp
 */
const BG_SRC = "/big_idea_background.webp";

const FONT_ID = "font-bf-display";
function useDisplayFont() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap";
    document.head.appendChild(link);
  }, []);
}

const BODY = "'Be Vietnam Pro', sans-serif";
const DISPLAY = "'Playfair Display', Georgia, serif";

const loops = ["Trì hoãn", "Tự nghi ngờ", "Kiểm soát", "Làm hài lòng", "thu mình", "Quay về điều quen thuộc"];

/** Vàng dùng chung cho các tiêu đề lớn của cả trang */
const goldText: CSSProperties = {
  background: "linear-gradient(180deg, #ffe9b0 0%, #f3c65a 55%, #e2a92f 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const fade = "radial-gradient(ellipse 68% 78% at 60% 50%, #000 38%, transparent 74%)";

export function BigIdeaSection() {
  useDisplayFont();
  return (
    <section
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0D0817] text-[#F3ECE0] lg:[font-size:clamp(9px,min(calc(100svh/62),1.15vw),20px)]"
      style={{ fontFamily: BODY }}
    >
      {/* ===== Nền: tối trơn + một visual ===== */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{ background: "radial-gradient(55% 60% at 15% 55%, rgba(110,50,160,.16), transparent 70%)" }}
      />
      <img
        src={BG_SRC}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[75%_center] opacity-30 lg:inset-auto lg:bottom-0 lg:right-0 lg:h-[96%] lg:w-auto lg:max-w-none lg:opacity-100"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      />

      {/* ===== Nội dung ===== */}
      <div className="relative w-full px-5 py-16 sm:px-10 lg:px-12 lg:py-[.6em]">
        <div className="mx-auto max-w-[1240px]">
          <div className="lg:w-[56%]">
            <h2
              className="pb-[.08em] pt-[.12em] text-[clamp(2.1rem,9vw,3.4rem)] font-bold uppercase leading-[1.18] lg:text-[3.9em] lg:leading-[1.15]"
              style={{ fontFamily: DISPLAY, ...goldText, filter: "drop-shadow(0 0 18px rgba(243,198,90,.22))" }}
            >
              BẠN KHÔNG THIẾU <br className="hidden lg:block" />
              KIẾN THỨC.
            </h2>
            <div aria-hidden className="mt-6 h-px w-24 bg-[#E6BE6A]/70 lg:mt-[1.2em] lg:w-[7em]" />

            <p className="mt-6 text-base leading-[1.7] text-[#F3ECE0]/75 lg:mt-[1.1em] lg:text-[length:max(15.5px,1.25em)]">
              Bạn đã đọc. Đã thiền. Đã chữa lành. <br />
              Đã hiểu về tiềm thức, năng lượng, manifestation.
            </p>

            <p className="mt-9 uppercase lg:mt-[1.8em]">
              <span className="block text-2xl font-bold leading-snug tracking-[.03em] text-[#E6BE6A] lg:text-[length:max(19px,1.75em)]">
                Nhưng hiểu rất nhiều
              </span>
              <span className="mt-2 block text-base font-medium leading-[1.6] tracking-[.03em] text-[#F3ECE0] lg:mt-[.5em] lg:text-[length:max(15.5px,1.2em)]">
                <span className="lg:block">không đồng nghĩa với việc mình có thể </span>
                <span className="lg:block">làm được điều đó một cách tự nhiên.</span>
              </span>
            </p>

            <p className="mt-9 text-base leading-[1.6] text-[#F3ECE0]/70 lg:mt-[1.8em] lg:text-[length:max(15.5px,1.15em)]">
              <span className="lg:block">Bởi vì dưới những gì bạn hiểu bằng lý trí vẫn có thể tồn tại </span>
              <span className="lg:block">những cách phản ứng cũ:</span>
            </p>

            {/* 6 biểu hiện: chữ thuần, không khung */}
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-y sm:grid-cols-3 border-white/10 py-4 lg:mt-[.9em] lg:gap-x-[1.2em] lg:gap-y-[.5em] lg:py-[.8em]">
              {loops.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-sm font-medium lg:gap-[.55em] lg:text-[length:max(15px,1.15em)]"
                >
                  <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-[#E6BE6A]" />
                  {label}
                </li>
              ))}
            </ul>

            {/* Cú reveal */}
            <div className="mt-10 lg:mt-[1.9em]">
              <p className="text-base text-[#F3ECE0]/75 lg:text-[length:max(15.5px,1.2em)]">Tôi gọi đó là</p>
              <p
                className="mt-1 text-[clamp(1.7rem,7.5vw,3rem)] font-bold leading-[1.25] text-[#fff3c9] [text-shadow:0_0_14px_rgba(255,214,110,.85),0_0_40px_rgba(246,196,81,.55)] lg:mt-[.1em] lg:whitespace-nowrap lg:text-[3.5em]"
                style={{ fontFamily: DISPLAY }}
              >
                SINH TỒN CHẠY NGẦM
              </p>
              <div
                aria-hidden
                className="mt-2 h-px w-full lg:mt-[.4em]"
                style={{ background: "linear-gradient(90deg, #E6BE6A, rgba(230,190,106,.15) 70%, transparent)" }}
              />
            </div>

            <blockquote className="mt-8 text-base italic leading-[1.6] text-[#F3ECE0]/90 lg:mt-[1.4em] lg:text-[length:max(15.5px,1.2em)]">
              <span className="block">“Có thể vấn đề không phải bạn cần học thêm.</span>
              <span className="block">Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.”</span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
