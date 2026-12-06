import { useEffect } from "react";

// Cùng hệ font và màu với Hero: Be Vietnam Pro + Source Serif 4, vàng #F5C560, nền #0D0916.
// ID riêng + đủ trọng lượng chữ nghiêng, để không phụ thuộc link font mà Hero đã nạp.
const FONT_ID = "font-beyond-fear-bigidea";
function useHeroFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const INK = "#0D0916";

const symptoms = ["Trì hoãn", "Tự nghi ngờ", "Kiểm soát", "Làm hài lòng", "Thu mình", "Quay về điều quen thuộc"];

// !important để CSS chung của web không ghi đè font (giống Hero)
const css = `
  .bi-section { font-family: 'Be Vietnam Pro', sans-serif; background: ${INK}; }
  .bi-section p { font-family: 'Be Vietnam Pro', sans-serif !important; font-weight: 300; }
  .bi-section p.bi-body { font-weight: 400; }
  .bi-section .bi-title { font-family: 'Be Vietnam Pro', sans-serif !important; font-weight: 700 !important; letter-spacing: -0.01em; }
  .bi-section .bi-caps { letter-spacing: 0.015em; }
  .bi-section .bi-serif { font-family: 'Source Serif 4', Georgia, serif !important; font-style: italic; font-weight: 500 !important; }
  .bi-cream, .bi-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.14em 0.14em 0.02em; margin-right: -0.12em;
  }
  .bi-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .bi-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }
  .bi-content { font-size: 16px; }

  @media (min-width: 1024px) {
    /* Chữ tự co giãn theo màn hình để vừa trọn một khung nhìn (giống Hero) */
    .bi-content { font-size: clamp(13px, min(2.2svh, 1.1vw), 22px); }
  }
`;

/** Vòng vô cực phát sáng phía sau câu chốt: hai lớp mờ, không có nét sắc, vùng giao nhau ở giữa được làm mờ để chữ luôn nổi rõ. */
function InfinityGlow() {
  // Vòng dẹt hơn, ôm khối tiêu đề thay vì vươn lên đè chữ phía trên/dưới
  const d =
    "M500 110C430 20 190 0 160 110C190 220 430 200 500 110C570 20 810 0 840 110C810 220 570 200 500 110Z";
  return (
    <svg
      viewBox="0 0 1000 220"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:w-[135%]"
    >
      <defs>
        <linearGradient id="bi-loop-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7C4DCC" />
          <stop offset="0.5" stopColor={GOLD} />
          <stop offset="1" stopColor="#7C4DCC" />
        </linearGradient>
        <filter id="bi-loop-blur-wide" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="bi-loop-blur-soft" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        {/* Làm mờ vùng giao nhau ở giữa để không xuyên qua chữ */}
        <radialGradient id="bi-loop-fade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.22" stopColor="#222" />
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="bi-loop-mask" maskUnits="userSpaceOnUse" x="0" y="-40" width="1000" height="300">
          <rect x="0" y="-40" width="1000" height="300" fill="url(#bi-loop-fade)" />
        </mask>
      </defs>
      <g mask="url(#bi-loop-mask)">
        <path d={d} stroke="url(#bi-loop-grad)" strokeWidth="22" strokeOpacity="0.2" filter="url(#bi-loop-blur-wide)" />
        <path d={d} stroke="url(#bi-loop-grad)" strokeWidth="3" strokeOpacity="0.3" filter="url(#bi-loop-blur-soft)" />
      </g>
    </svg>
  );
}

function Ornament() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-[min(22em,80%)] items-center gap-[0.9em]">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}aa)` }} />
      <span style={{ color: GOLD, fontSize: "1em", lineHeight: 1 }}>✦</span>
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}aa, transparent)` }} />
    </div>
  );
}

export function BigIdeaSection() {
  useHeroFonts();
  return (
    <section className="bi-section relative isolate flex w-full flex-col items-center overflow-hidden text-white lg:min-h-[100svh] lg:justify-center">
      <style>{css}</style>

      {/* Nền tím phát sáng ở giữa */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 52% at 50% 46%, rgba(110,50,160,.3), transparent 72%)" }}
      />

      <div className="bi-content w-full px-5 py-16 sm:px-10 lg:px-12 lg:py-[1.4em]">
        <div className="mx-auto max-w-[54em] text-center">
          {/* Eyebrow giống Hero, có đường kẻ hai bên */}
          <div className="flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
            <span aria-hidden="true" className="h-px w-[4em] sm:w-[6em]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}99)` }} />
            <span className="text-[0.8em] font-semibold tracking-[0.35em]">BEYOND FEAR™</span>
            <span aria-hidden="true" className="h-px w-[4em] sm:w-[6em]" style={{ background: `linear-gradient(90deg, ${GOLD}99, transparent)` }} />
          </div>

          <h2 className="bi-title mt-[1.2em] text-[2.25em] leading-[1.2] lg:text-[3.5em] lg:leading-[1.18]">
            <span className="bi-cream">Bạn không </span>
            <span className="bi-gold italic">thiếu kiến thức.</span>
          </h2>

          <div className="mx-auto mt-[1.6em] max-w-[40em]">
            <p className="bi-body leading-[1.7] text-white/70 [text-wrap:pretty]">
              Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu về tiềm thức, năng lượng, manifestation.
            </p>
            <p className="bi-body mt-[1.5em] leading-[1.7] text-white/70 [text-wrap:pretty]">
              Nhưng đến lúc thật sự phải bước tới…
            </p>
            <p className="bi-serif mt-[0.4em] text-[1.12em] leading-[1.65] [text-wrap:pretty]" style={{ color: "#F3D98F" }}>
              bạn vẫn có thể trì hoãn, tự nghi ngờ, kiểm soát, thu mình hoặc quay về điều quen thuộc.
            </p>
          </div>

          <div className="mt-[2.1em]">
            <Ornament />
          </div>

          {/* Câu chốt + vòng vô cực */}
          <div className="relative mt-[1.6em]">
            <InfinityGlow />
            <h3 className="bi-title bi-caps text-[1.5em] leading-[1.25] lg:text-[2.15em]">
              <span className="block lg:whitespace-nowrap">
                <span className="bi-cream">HIỂU RẤT NHIỀU</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span className="bi-cream">KHÔNG CÓ NGHĨA</span>
              </span>
              <span className="block lg:whitespace-nowrap">
                <span className="bi-gold">NHỮNG PHẢN ỨNG CŨ ĐÃ NGỪNG CẦM LÁI.</span>
              </span>
            </h3>
          </div>

          {/* 6 biểu hiện */}
          <ul aria-label="Những biểu hiện của sinh tồn chạy ngầm" className="mt-[1.8em] flex flex-wrap items-center justify-center gap-x-[0.9em] gap-y-[0.7em]">
            {symptoms.map((s, i) => (
              <li key={s} className="flex items-center gap-[0.9em]">
                <span
                  className="rounded-full border px-[1.1em] py-[0.5em] text-[0.74em] font-medium uppercase tracking-[0.14em] text-white/90"
                  style={{ borderColor: `${GOLD}66` }}
                >
                  {s}
                </span>
                {i < symptoms.length - 1 && (
                  <span aria-hidden="true" className="hidden lg:block" style={{ color: GOLD }}>•</span>
                )}
              </li>
            ))}
          </ul>

          {/* Đặt tên khái niệm */}
          <div className="mt-[3.2em] flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
            <span aria-hidden="true" className="h-px w-[3em] sm:w-[5em]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}88)` }} />
            <span className="text-[0.78em] font-medium tracking-[0.4em]">TÔI GỌI ĐÓ LÀ</span>
            <span aria-hidden="true" className="h-px w-[3em] sm:w-[5em]" style={{ background: `linear-gradient(90deg, ${GOLD}88, transparent)` }} />
          </div>

          <p
            className="bi-serif mt-[0.55em] text-[2.1em] leading-[1.2] lg:text-[3.4em]"
            style={{ fontWeight: 600, filter: "drop-shadow(0 0 0.4em rgba(245,197,96,.3))" }}
          >
            <span className="bi-gold">SINH TỒN CHẠY NGẦM</span>
          </p>
          <div
            aria-hidden="true"
            className="mx-auto mt-[0.5em] h-px w-[min(34em,90%)]"
            style={{
              background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
              boxShadow: `0 0 14px ${GOLD}aa`,
            }}
          />

          <div className="mx-auto mt-[2.4em] max-w-[44em]">
            <p className="bi-body text-[1.08em] leading-[1.7] text-white/70 [text-wrap:pretty]">
              Có thể vấn đề không phải bạn cần học thêm.
            </p>
            <p className="bi-body mt-[0.3em] text-[1.08em] leading-[1.7] text-white/70 [text-wrap:pretty]">
              Có thể bạn cần nhìn rõ điều gì vẫn đang âm thầm quyết định thay mình.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
