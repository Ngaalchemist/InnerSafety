import { useEffect, useRef } from "react";

/**
 * Ảnh nền: lưu file big_idea_mirror.webp vào
 * artifacts/inner-safety/public/big_idea_mirror.webp
 */
const BG_SRC = "/big_idea_mirror.webp";

// Cùng font, cùng màu với Hero
const FONT_ID = "font-beyond-fear-hero";
function useHeroFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const INK = "#0D0916";

// !important để CSS chung của web không ghi đè font (giống Hero)
const css = `
  .bi-section { font-family: 'Be Vietnam Pro', sans-serif; background: ${INK}; }
  .bi-section p { font-family: 'Be Vietnam Pro', sans-serif !important; font-weight: 300; }
  .bi-section p.font-bold { font-weight: 700; }
  .bi-section .bi-title, .bi-section .bi-serif {
    font-family: 'Source Serif 4', 'Source Serif 4 Variable', Georgia, serif !important;
  }
  .bi-section .bi-title { font-weight: 600 !important; letter-spacing: -0.015em; text-wrap: balance; }
  .bi-cream, .bi-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.02em;
  }
  .bi-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .bi-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }

  .bi-bg { position: relative; height: 340px; overflow: hidden; }
  .bi-bg img { width: 100%; height: 100%; object-fit: cover; object-position: 82% center; }
  .bi-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 65%, ${INK} 100%); }
  .bi-content { font-size: 16px; }

  @media (min-width: 1024px) {
    .bi-bg { position: absolute; inset: 0; height: auto; }
    .bi-bg::after { background: linear-gradient(180deg, transparent 76%, ${INK} 100%); }
    .bi-bg img {
      position: absolute; right: 0; bottom: 0; width: auto; max-width: none; height: 100%;
      transform: translateX(2%);
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 34%);
      mask-image: linear-gradient(90deg, transparent, #000 34%);
    }
    /* Chữ tự co giãn theo màn hình để vừa trọn một khung nhìn */
    .bi-content { font-size: clamp(11px, min(2.1svh, 0.9vw), 18px); }
  }
`;

export function BigIdeaSection() {
  useHeroFonts();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>(".bi-title, .bi-serif").forEach((el) => {
      el.style.setProperty("font-family", "'Source Serif 4', 'Source Serif 4 Variable', Georgia, serif", "important");
      el.querySelectorAll<HTMLElement>("*").forEach((c) => c.style.setProperty("font-family", "inherit", "important"));
    });
  }, []);

  return (
    <section ref={ref} className="bi-section relative isolate flex w-full flex-col overflow-hidden text-white lg:min-h-[100svh] lg:justify-center">
      <style>{css}</style>

      <div className="bi-bg -z-10" aria-hidden="true">
        <img src={BG_SRC} alt="" />
      </div>

      <div className="bi-content w-full px-5 pb-14 pt-2 sm:px-10 lg:px-12 lg:py-[1.2em]">
        <div className="mx-auto max-w-[1320px]">
          {/* Tỉ lệ theo bản bố cục đã chốt: 1em = cỡ chữ đoạn văn, cột chữ rộng 49.7em */}
          <div className="lg:w-[49.7em]">
            <h2 className="bi-title text-[1.9em] leading-[1.2] lg:text-[2.57em] lg:leading-[1.17]">
              <span className="lg:block lg:whitespace-nowrap">
                <span className="bi-cream">Chế độ sinh tồn không phải lúc nào cũng </span>
              </span>
              <span className="lg:block lg:whitespace-nowrap">
                <span className="bi-cream">trông giống </span>
                <span className="bi-gold whitespace-nowrap">nỗi sợ.</span>
              </span>
            </h2>
            <div aria-hidden="true" className="mt-[1em] h-px w-[3.57em]" style={{ background: GOLD }} />

            <p className="mt-[1.17em] text-[length:1em] leading-[1.64] text-white/80 lg:whitespace-nowrap lg:text-[length:1em]">
              Nó có thể ẩn sau sự bận rộn không ngừng, sự cầu toàn, nhu cầu kiểm soát hay thói quen luôn đặt người khác{" "}
              <br className="hidden lg:block" />
              lên trước mình.
            </p>
            <p className="mt-[1.14em] text-[length:1em] leading-[1.64] text-white/80 lg:whitespace-nowrap lg:text-[length:1em]">
              Đó có thể là những cách bạn từng học để cảm thấy an toàn, được chấp nhận hoặc tránh tổn thương.
            </p>
            <p className="mt-[1.14em] text-[length:1em] leading-[1.64] text-white/80 lg:whitespace-nowrap lg:text-[length:1em]">
              Khi những phản ứng ấy lặp lại đủ lâu, bạn có thể bắt đầu tin rằng:
            </p>

            <blockquote className="bi-serif mt-[0.5em] text-[2em] italic leading-[1.35]">
              <span className="bi-gold">“Tôi vốn là người như vậy.”</span>
            </blockquote>

            <div aria-hidden="true" className="mt-[1.2em] h-px w-full bg-white/20" />

            <h3 className="bi-title mt-[0.75em] text-[1.9em] leading-[1.2] lg:text-[2.57em] lg:leading-[1.17]">
              <span className="lg:block lg:whitespace-nowrap">
                <span className="bi-cream">Nhưng sinh tồn là một khuôn mẫu. </span>
                <span className="bi-gold">Không </span>
              </span>
              <span className="lg:block lg:whitespace-nowrap">
                <span className="bi-gold">phải bản sắc của bạn.</span>
              </span>
            </h3>

            <p className="mt-[1.17em] text-[length:1em] leading-[1.64] text-white/80 lg:whitespace-nowrap lg:text-[length:1em]">
              Những gì từng giúp bạn tự bảo vệ mình không nhất thiết phải tiếp tục quyết định tương lai của bạn.
            </p>

            <p className="mt-[1.2em] font-bold italic leading-[1.64] lg:text-[length:1.07em]" style={{ color: "#FFE08A" }}>
              Bạn có thể học cách lựa chọn khác đi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
