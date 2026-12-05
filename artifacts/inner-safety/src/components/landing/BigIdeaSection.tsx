import { useEffect } from "react";

/**
 * Ảnh nền: lưu file big_idea_background.webp vào
 * artifacts/inner-safety/public/big_idea_background.webp
 */
const BG_SRC = "/big_idea_background.webp";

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
  .bi-section p { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .bi-section .bi-title, .bi-section .bi-serif, .bi-section p.bi-serif {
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
    .bi-bg::after { display: none; }
    .bi-bg img {
      position: absolute; right: 0; bottom: 0; width: auto; max-width: none; height: 100%;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 24%);
      mask-image: linear-gradient(90deg, transparent, #000 24%);
    }
    /* Chữ tự co giãn theo màn hình để vừa trọn một khung nhìn */
    .bi-content { font-size: clamp(12px, min(2.05svh, 1.06vw), 20px); }
  }
`;

export function BigIdeaSection() {
  useHeroFonts();

  return (
    <section className="bi-section relative isolate flex w-full flex-col overflow-hidden text-white lg:min-h-[100svh] lg:justify-center">
      <style>{css}</style>

      <div className="bi-bg -z-10" aria-hidden="true">
        <img src={BG_SRC} alt="" />
      </div>

      <div className="bi-content w-full px-5 pb-14 pt-2 sm:px-10 lg:px-12 lg:py-[1.2em]">
        <div className="mx-auto max-w-[1320px]">
          <div className="lg:w-[47%]">
            <h2 className="bi-title text-[2.1em] leading-[1.2] lg:text-[3.3em]">
              <span className="lg:block">
                <span className="bi-cream">Chế độ sinh tồn không phải </span>
              </span>
              <span className="lg:block">
                <span className="bi-cream">lúc nào cũng trông giống </span>
              </span>
              <span className="lg:block">
                <span className="bi-gold whitespace-nowrap">nỗi sợ.</span>
              </span>
            </h2>
            <div aria-hidden="true" className="mt-[1em] h-px w-24" style={{ background: GOLD }} />

            <div className="mt-[1.2em] space-y-[0.8em] font-light leading-[1.65] text-white/80">
              <p>
                Nó có thể ẩn sau sự bận rộn không ngừng, sự cầu toàn, nhu cầu kiểm soát hay thói quen
                luôn đặt người khác lên trước mình.
              </p>
              <p>
                Đó có thể là những cách bạn từng học để cảm thấy an toàn, được chấp nhận hoặc tránh
                tổn thương.
              </p>
              <p>Khi những phản ứng ấy lặp lại đủ lâu, bạn có thể bắt đầu tin rằng:</p>
            </div>

            <blockquote className="bi-serif mt-[0.5em] text-[1.7em] italic leading-[1.35]">
              <span className="bi-gold">“Tôi vốn là người như vậy.”</span>
            </blockquote>

            <div
              aria-hidden="true"
              className="mt-[1em] h-px w-full max-w-[560px]"
              style={{
                background: `linear-gradient(90deg, ${GOLD}, rgba(245,197,96,0.25) 70%, transparent)`,
              }}
            />

            <h3 className="bi-title mt-[0.8em] text-[1.7em] leading-[1.3] lg:text-[1.95em]">
              <span className="block">
                <span className="bi-cream">Nhưng sinh tồn là một khuôn mẫu.</span>
              </span>
              <span className="block">
                <span className="bi-gold">Không phải bản sắc của bạn.</span>
              </span>
            </h3>

            <p className="mt-[0.8em] font-light leading-[1.65] text-white/80">
              Những gì từng giúp bạn tự bảo vệ mình không nhất thiết phải tiếp tục quyết định tương lai
              của bạn.
            </p>

            <div
              className="mt-[1.3em] inline-block rounded-full px-[1.6em] py-[0.7em]"
              style={{ border: `1px solid ${GOLD}`, boxShadow: "0 0 22px rgba(245,197,96,0.3)" }}
            >
              <p className="bi-serif text-[1.2em] italic leading-snug" style={{ color: "#FFE08A" }}>
                Bạn có thể học cách lựa chọn khác đi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
