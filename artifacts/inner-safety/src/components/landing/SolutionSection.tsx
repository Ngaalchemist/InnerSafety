import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import backgroundImage from '@assets/Mystic Stairway to the Golden Portal.png';

// ID mới để chắc chắn link font Cormorant được nạp (ID cũ có thể đã tồn tại với danh sách font khác)
const FONT_ID = 'isc-solution-fonts-v2';
function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';
    document.head.appendChild(link);
  }, []);
}

const serif = "'Cormorant Garamond', 'Playfair Display', Georgia, serif";
const sans = "'Be Vietnam Pro', sans-serif";
const ivory = '#F4EBDD';
const gold = '#E8B95E';

const goldGradient: CSSProperties = {
  background: 'linear-gradient(180deg, #FFE7AE 0%, #F0C262 50%, #D9A13F 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const creamGradient: CSSProperties = {
  background: 'linear-gradient(180deg, #FBF1DA 0%, #E9D3A3 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const glow = '0 0 14px rgba(232,185,94,.4), 0 2px 6px rgba(0,0,0,.75)';
const softShadow = '0 2px 6px rgba(0,0,0,.85)';

/*
 * Toạ độ tính theo % của ảnh nền 1672 x 941.
 * Mỗi bước nằm trên mặt đứng (riser) của một bậc thang trong ảnh.
 * `scale` thu nhỏ dần chữ ở các bậc trên cùng, giống phối cảnh trong ảnh mẫu.
 */
const steps = [
  { n: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', left: 53.4, top: 37.6, width: 21.0, height: 7.0, scale: 0.84 },
  { n: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', left: 41.8, top: 45.0, width: 26.0, height: 7.4, scale: 0.92 },
  { n: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', left: 32.6, top: 52.9, width: 28.0, height: 8.2, scale: 0.97 },
  { n: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', left: 21.8, top: 61.7, width: 34.0, height: 9.0, scale: 1 },
  { n: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhìn rõ điều đang xảy ra', left: 10.0, top: 71.4, width: 38.0, height: 9.8, scale: 1 },
];

const divider: CSSProperties = {
  background: 'linear-gradient(90deg, transparent, #DFAE4F, transparent)',
};

export function SolutionSection() {
  useFonts();

  return (
    <section className="isc-root bg-[#0b0705] px-4 py-10 text-[#F4EBDD] sm:px-6 lg:py-16" style={{ fontFamily: sans }}>
      {/* Khoá font + độ đậm, tránh CSS global của site ghi đè */}
      <style>{`
        .isc-root, .isc-root * { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif !important; font-synthesis: none; font-variant-numeric: lining-nums; }
        .isc-root h2, .isc-root p, .isc-root span { font-weight: 500 !important; }
        .isc-root .isc-b { font-weight: 600 !important; }
      `}</style>

      {/* ───────── Desktop ───────── */}
      <div
        className="relative mx-auto hidden w-full max-w-[1274px] overflow-hidden rounded-xl border border-white/10 lg:block"
        style={{ aspectRatio: '1672 / 941', containerType: 'inline-size', background: '#100a06' }}
      >
        <img
          src={backgroundImage}
          alt="Người phụ nữ quay lưng bước lên những bậc thang hướng về cánh cổng ánh vàng"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Làm tối nhẹ vùng chữ để dễ đọc */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,5,3,.22) 0%, rgba(8,5,3,.1) 45%, rgba(8,5,3,0) 75%)',
          }}
        />

        {/* Tên phương pháp (logo đã có sẵn trong ảnh nền) */}
        <div className="absolute whitespace-nowrap text-center" style={{ left: '4.6%', top: '32.4%', width: '20%' }}>
          <div
            style={{
              ...goldGradient,
              fontFamily: serif,
              fontSize: '2.8cqw',
              lineHeight: 1.05,
              letterSpacing: '.07em',
            }}
          >
            INNER SAFETY
          </div>
          <div
            style={{
              ...goldGradient,
              fontFamily: serif,
              fontSize: '2.3cqw',
              lineHeight: 1.2,
              letterSpacing: '.32em',
              paddingLeft: '.32em',
            }}
          >
            METHOD<sup style={{ fontSize: '.4em', letterSpacing: 0 }}>™</sup>
          </div>
          <span className="mx-auto mt-[1.2cqw] block h-px w-full" style={divider} />
        </div>

        {/* Tiêu đề + lời dẫn */}
        <div className="absolute text-center" style={{ left: '17%', top: '3.4%', width: '64%' }}>
          <h2
            className="isc-b whitespace-nowrap uppercase"
            style={{
              fontFamily: serif,
              fontStyle: 'italic',
              fontSize: 'clamp(20px, 3.1cqw, 52px)',
              lineHeight: 1.12,
              letterSpacing: '.02em',
              textShadow: softShadow,
            }}
          >
            <span style={creamGradient}>5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
            <br />
            <span style={goldGradient}>ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
          </h2>
          <span className="mx-auto mt-[1cqw] block h-px w-[62%]" style={divider} />
          <p
            className="mt-[1cqw] whitespace-nowrap italic"
            style={{
              fontFamily: serif,
              fontSize: '1.62cqw',
              lineHeight: 1.4,
              color: ivory,
              textShadow: softShadow,
            }}
          >
            Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành
            <br />
            và bắt đầu lựa chọn khác đi.
          </p>
        </div>

        {/* 5 bước nằm trực tiếp trên mặt bậc thang */}
        <ol aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức">
          {steps.map(({ n, title, desc, left, top, width, height, scale }) => (
            <li
              key={n}
              className="absolute flex items-center"
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
            >
              <span
                style={{
                  ...goldGradient,
                  fontFamily: serif,
                  fontSize: `${3.2 * scale}cqw`,
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 8px rgba(232,185,94,.4))',
                }}
              >
                {n}
              </span>
              <div className="min-w-0" style={{ marginLeft: `${0.95 * scale}cqw` }}>
                <p
                  className="isc-b whitespace-nowrap"
                  style={{ fontFamily: serif, fontSize: `${1.95 * scale}cqw`, lineHeight: 1.1, letterSpacing: '.05em', color: ivory, textShadow: glow }}
                >
                  <span style={{ color: gold, marginRight: `${0.55 * scale}cqw` }}>—</span>
                  {title}
                </p>
                <p
                  className="whitespace-nowrap italic"
                  style={{ fontFamily: serif, marginTop: `${0.2 * scale}cqw`, fontSize: `${1.28 * scale}cqw`, lineHeight: 1.15, color: ivory, opacity: 0.92, textShadow: softShadow }}
                >
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Câu kết */}
        <div className="absolute text-center" style={{ left: '11%', width: '52%', top: '86.2%' }}>
          <p
            className="whitespace-nowrap italic"
            style={{ fontFamily: serif, fontSize: '2.35cqw', lineHeight: 1.2, color: '#F0D9A4', textShadow: glow }}
          >
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <div className="mx-auto mt-[1.1cqw] flex w-[84%] items-center gap-[1.2cqw]">
            <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #DFAE4F)' }} />
            <span style={{ color: gold, fontSize: '1.9cqw', lineHeight: 1 }}>✦</span>
            <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #DFAE4F, transparent)' }} />
          </div>
        </div>
      </div>

      {/* ───────── Mobile / tablet ───────── */}
      <div className="mx-auto overflow-hidden rounded-2xl border border-white/10 lg:hidden" style={{ maxWidth: 720, background: '#100a06' }}>
        <div className="relative h-[280px] sm:h-[400px]">
          <img
            src={backgroundImage}
            alt="Người phụ nữ quay lưng bước lên những bậc thang hướng về cánh cổng ánh vàng"
            className="h-full w-full object-cover"
            style={{ objectPosition: '72% center' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(8,5,3,.02) 30%, #100a06 100%)' }} />
          <div className="absolute bottom-4 left-4 flex items-center gap-3" style={{ color: gold }}>
            <svg viewBox="0 0 200 200" className="h-14 w-14" fill="none" aria-hidden>
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="5" />
              <path d="M100 31 167 147H33L100 31Z" stroke="currentColor" strokeWidth="5" />
              <circle cx="100" cy="111" r="28" stroke="currentColor" strokeWidth="5" />
              <circle cx="100" cy="177" r="6" fill="currentColor" />
            </svg>
            <span style={{ fontFamily: serif, letterSpacing: '.08em' }}>
              INNER SAFETY
              <br />
              METHOD™
            </span>
          </div>
        </div>

        <div className="px-5 pb-8 pt-2 text-center sm:px-8">
          <h2 className="isc-b text-[clamp(23px,5.8vw,38px)] uppercase italic leading-tight" style={{ fontFamily: serif }}>
            <span className="text-[#F4EBDD]">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
            <br />
            <span className="text-[#E8B95E]">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
          </h2>
          <p className="mt-4 text-base italic leading-relaxed text-[#F4EBDD]/90 sm:text-lg" style={{ fontFamily: serif }}>
            Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành và bắt đầu lựa chọn khác đi.
          </p>

          <ol className="mt-6 space-y-3 text-left">
            {[...steps].reverse().map(({ n, title, desc }, i) => (
              <li
                key={n}
                className="flex items-center gap-4 rounded-lg border border-[#E8B95E]/30 bg-black/30 px-4 py-3"
                style={{ marginLeft: `${i * 10}px` }}
              >
                <span className="text-3xl text-[#E8B95E]" style={{ fontFamily: serif }}>{n}</span>
                <div>
                  <p className="isc-b text-base tracking-wide text-[#F4EBDD] sm:text-lg" style={{ fontFamily: serif }}>
                    — {title}
                  </p>
                  <p className="text-sm italic leading-snug text-[#F4EBDD]/85" style={{ fontFamily: serif }}>{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-7 text-xl italic leading-snug text-[#F0D9A4] sm:text-2xl" style={{ fontFamily: serif }}>
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <div className="mx-auto mt-3 flex w-3/4 items-center gap-3 text-[#E8B95E]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8B95E]" />
            <span>✦</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8B95E]" />
          </div>
        </div>
      </div>
    </section>
  );
}
