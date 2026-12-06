import { useEffect } from "react";
import { Eye, Heart, LogIn, Split, Sprout } from "lucide-react";

// Cùng hệ font và màu với Hero / Big Idea: Be Vietnam Pro + Source Serif 4, vàng #F5C560, nền #0D0916.
const FONT_ID = "font-beyond-fear-solution";
function useSolutionFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const INK = "#0D0916";
const BORDER = "rgba(185,138,245,0.35)";

// Copy theo bản thiết kế bạn gửi.
const steps = [
  { n: "01", title: "NHẬN BIẾT", desc: "Nhìn thấy phản ứng cũ.", icon: Eye },
  { n: "02", title: "THẤU HIỂU", desc: "Hiểu điều đang bảo vệ bạn.", icon: Heart },
  { n: "03", title: "TRỞ VỀ GỐC RỄ", desc: "Chạm vào niềm tin cũ.", icon: Sprout },
  { n: "04", title: "LỰA CHỌN LẠI", desc: "Tạo một cách đáp lại mới.", icon: Split },
  { n: "05", title: "BƯỚC TỚI", desc: "Biến lựa chọn thành hành động.", icon: LogIn },
];

// !important ở font-family/weight (và gắn cả vào span) để CSS chung của web không ghi đè.
const css = `
  .sol-root {
    font-family: 'Be Vietnam Pro', sans-serif;
    background:
      radial-gradient(55% 38% at 50% 8%, rgba(110,50,160,.3), transparent 72%),
      radial-gradient(50% 30% at 50% 100%, rgba(110,50,160,.18), transparent 72%),
      ${INK};
  }
  .sol-root .sol-sans, .sol-root .sol-sans span { font-family: 'Be Vietnam Pro', sans-serif !important; }
  .sol-root .sol-serif, .sol-root .sol-serif span { font-family: 'Source Serif 4', Georgia, serif !important; }

  .sol-cream, .sol-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    -webkit-box-decoration-break: clone; box-decoration-break: clone;
    padding: 0.14em 0.14em 0.14em 0.02em; margin-right: -0.12em;
  }
  .sol-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F3E3CF 100%); }
  .sol-gold { background-image: linear-gradient(180deg, #FFE08A 0%, #E9A93A 100%); }

  /* Mobile */
  .sol-root .sol-eyebrow { font-size: 12px; font-weight: 500 !important; letter-spacing: 0.26em; color: rgba(245,197,96,.85); }
  .sol-root .sol-h2 { font-size: clamp(24px, 6.4vw, 34px); line-height: 1.16; font-weight: 700 !important; letter-spacing: 0.005em; margin-top: 24px; }
  .sol-root .sol-h2 span { font-weight: 700 !important; }
  .sol-root .sol-tag { font-size: 20px; line-height: 1.4; font-style: italic; font-weight: 400 !important; color: #F6E9D2; margin-top: 28px; }
  .sol-root .sol-lead { font-size: 15px; line-height: 1.65; font-weight: 300 !important; color: rgba(255,255,255,.82); margin-top: 16px; }
  .sol-root .sol-grid { margin-top: 44px; }
  .sol-root .sol-card {
    position: relative; display: flex; flex-direction: column; align-items: center; text-align: center;
    border: 1px solid ${BORDER}; border-radius: 18px; padding: 22px 16px 20px;
    background: linear-gradient(180deg, rgba(45,27,70,.55), rgba(22,13,38,.7));
  }
  .sol-root .sol-card-line { position: absolute; top: -1px; left: 25%; right: 25%; height: 1px; background: linear-gradient(90deg, transparent, ${GOLD}, transparent); }
  .sol-root .sol-head { margin-top: 14px; display: flex; align-items: baseline; justify-content: center; gap: 0.6em; flex-wrap: wrap; }
  .sol-root .sol-n { font-size: 15px; font-weight: 600 !important; color: ${GOLD}; }
  .sol-root .sol-title { font-size: 15px; line-height: 1.25; font-weight: 600 !important; letter-spacing: 0.04em; color: #F4EBDD; }
  .sol-root .sol-desc { font-size: 14px; line-height: 1.5; font-weight: 300 !important; color: rgba(255,255,255,.78); margin-top: 8px; }
  .sol-root .sol-link { display: none; }
  .sol-root .sol-close { font-size: 24px; line-height: 1.35; font-style: italic; font-weight: 500 !important; color: #F3D98F; margin-top: 18px; }
  .sol-root .sol-close-wrap { margin-top: 56px; }

  @media (min-width: 1024px) {
    .sol-root .sol-eyebrow { font-size: clamp(12px, 0.95vw, 15px); }
    .sol-root .sol-h2 { font-size: clamp(36px, 3.7vw, 58px); margin-top: 28px; }
    .sol-root .sol-tag { font-size: clamp(22px, 2vw, 32px); margin-top: 32px; }
    .sol-root .sol-lead { font-size: clamp(15px, 1.3vw, 19px); margin-top: 18px; }
    .sol-root .sol-grid { margin-top: clamp(52px, 4.4vw, 72px); }
    .sol-root .sol-card { padding: clamp(22px, 1.8vw, 30px) clamp(12px, 1.1vw, 18px) clamp(20px, 1.6vw, 26px); }
    .sol-root .sol-head { margin-top: 16px; gap: 0.5em; }
    .sol-root .sol-n { font-size: clamp(13px, 1.1vw, 17px); }
    .sol-root .sol-title { font-size: clamp(13px, 1.1vw, 17px); }
    .sol-root .sol-desc { font-size: clamp(12.5px, 1vw, 16px); margin-top: 10px; }
    .sol-root .sol-link { display: block; position: absolute; top: 50%; left: 100%; width: var(--sol-gap); height: 1px; background: ${GOLD}66; }
    .sol-root .sol-link::after { content: ''; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; border-radius: 9999px; background: ${GOLD}; transform: translate(-50%, -50%); box-shadow: 0 0 8px ${GOLD}aa; }
    .sol-root .sol-close { font-size: clamp(28px, 2.7vw, 42px); margin-top: 22px; }
    .sol-root .sol-close-wrap { margin-top: clamp(64px, 5.2vw, 88px); }
    .sol-root .sol-pad { padding-top: clamp(100px, 8vw, 140px); padding-bottom: clamp(100px, 8vw, 140px); }
  }
`;

function Rule({ w, glow = false }: { w: string; glow?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="mx-auto block h-px"
      style={{
        width: w,
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        boxShadow: glow ? `0 0 10px ${GOLD}66` : undefined,
      }}
    />
  );
}

function Star() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-[min(22em,75%)] items-center gap-[0.9em]">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}aa)` }} />
      <span style={{ color: GOLD, fontSize: "1em", lineHeight: 1 }}>✦</span>
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${GOLD}aa, transparent)` }} />
    </div>
  );
}

export function SolutionSection() {
  useSolutionFonts();
  return (
    <section className="sol-root relative isolate w-full overflow-hidden text-white">
      <style>{css}</style>

      <div className="sol-pad px-5 py-16 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-[1240px] text-center">
          {/* Tên phương pháp */}
          <div className="flex items-center justify-center gap-[1.2em]" style={{ color: GOLD }}>
            <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}99)` }} />
            <span className="sol-sans sol-eyebrow">INNER SAFETY METHOD™</span>
            <span aria-hidden="true" className="h-px w-10 sm:w-24 lg:w-32" style={{ background: `linear-gradient(90deg, ${GOLD}99, transparent)` }} />
          </div>

          {/* Tiêu đề */}
          <h2 className="sol-sans sol-h2">
            <span className="block lg:whitespace-nowrap">
              <span className="sol-cream">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
            </span>
            <span className="block lg:whitespace-nowrap">
              <span className="sol-gold">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
            </span>
          </h2>

          <div className="mt-5 lg:mt-6">
            <Rule w="min(760px, 86%)" glow />
          </div>

          <p className="sol-serif sol-tag [text-wrap:balance]">Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.</p>

          <p className="sol-lead mx-auto max-w-[56em] [text-wrap:balance]">
            Trong 7 ngày, Beyond Fear đưa bạn đi qua một tiến trình giúp bạn nhận ra vòng lặp khi nó bắt đầu, hiểu điều nằm phía dưới và tạo ra một lựa chọn mới.
          </p>

          {/* 5 bước: thẻ chữ, nối với nhau bằng đường kẻ và chấm vàng */}
          <ol
            className="sol-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7"
            style={{ ["--sol-gap" as string]: "1.75rem" }}
            aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức"
          >
            {steps.map(({ n, title, desc, icon: Icon }) => (
              <li
                key={n}
                className="sol-card sm:last:col-span-2 sm:last:w-[calc(50%-0.5rem)] sm:last:justify-self-center lg:last:col-span-1 lg:last:w-auto lg:last:justify-self-stretch"
              >
                <span aria-hidden="true" className="sol-card-line" />
                <Icon className="h-9 w-9 lg:h-11 lg:w-11" style={{ color: GOLD }} strokeWidth={1.3} aria-hidden="true" />
                <div className="sol-sans sol-head">
                  <span className="sol-n">{n}</span>
                  <span className="sol-title">{title}</span>
                </div>
                <p className="sol-sans sol-desc [text-wrap:balance]">{desc}</p>
                {n !== "05" && <span aria-hidden="true" className="sol-link" />}
              </li>
            ))}
          </ol>

          {/* Câu kết */}
          <div className="sol-close-wrap">
            <Star />
            <p className="sol-serif sol-close [text-wrap:balance]">
              Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn vẫn là người cầm lái.
            </p>
            <div className="mt-5">
              <Rule w="min(640px, 80%)" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
