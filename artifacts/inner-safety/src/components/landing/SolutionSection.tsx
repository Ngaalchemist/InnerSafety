import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import backgroundImage from '@assets/Mystic Stairway to the Golden Portal.png';

// ID mới để chắc chắn link font được nạp (tránh trùng ID của bản cũ)
const FONT_ID = 'isc-solution-fonts-v4';
function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&display=swap';
    document.head.appendChild(link);
  }, []);
}

const sans = "'Be Vietnam Pro', sans-serif";
const serif = "'Cormorant Garamond', Georgia, serif";
const ivory = '#F4EBDD';
const cream = '#F7EBD3';
const gold = '#E8B95E';

const goldGradient: CSSProperties = {
  background: 'linear-gradient(180deg, #FFE7AE 0%, #F3C65A 55%, #E2A92F 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const softShadow = '0 2px 6px rgba(0,0,0,.8)';
const titleShadow = '0 2px 10px rgba(0,0,0,.75)';

/*
 * Toạ độ tính theo % của ảnh nền 1672 x 941.
 * Mỗi bước nằm trên mặt đứng (riser) của một bậc thang trong ảnh.
 * `scale` thu nhỏ nhẹ ở các bậc trên cùng vì chỗ trống hẹp hơn (và tránh tà áo nhân vật).
 */
const steps = [
  { n: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', left: 53.0, top: 37.5, width: 21.5, height: 7.1, scale: 0.88 },
  { n: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', left: 41.8, top: 45.0, width: 28.0, height: 7.5, scale: 0.95 },
  { n: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', left: 32.6, top: 52.9, width: 30.0, height: 8.3, scale: 1 },
  { n: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', left: 21.8, top: 61.7, width: 36.0, height: 9.1, scale: 1 },
  { n: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhìn rõ điều đang xảy ra', left: 10.0, top: 71.4, width: 40.0, height: 9.9, scale: 1 },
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
        .isc-root .isc-sans { font-family: 'Be Vietnam Pro', sans-serif !important; font-synthesis: none; }
        .isc-root .isc-serif { font-family: 'Cormorant Garamond', Georgia, serif !important; font-synthesis: none; font-variant-numeric: lining-nums; }
        .isc-root .isc-w5 { font-weight: 500 !important; }
        .isc-root .isc-w6 { font-weight: 600 !important; }
        .isc-root .isc-w7 { font-weight: 700 !important; }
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
              'linear-gradient(90deg, rgba(8,5,3,.3) 0%, rgba(8,5,3,.14) 45%, rgba(8,5,3,0) 78%)',
          }}
        />

        {/* Tên phương pháp (biểu tượng đã có sẵn trong ảnh nền) */}
        <div className="absolute text-center" style={{ left: '2.6%', top: '32.4%', width: '24%' }}>
          <span
            className="isc-serif isc-w6 inline-block whitespace-nowrap"
            style={{ ...goldGradient, fontWeight: 600, fontSize: '2.95cqw', lineHeight: 1.1, letterSpacing: '.07em', paddingLeft: '.07em' }}
          >
            INNER SAFETY
          </span>
          <br />
          <span
            className="isc-serif inline-block whitespace-nowrap"
            style={{ ...goldGradient, fontWeight: 600, fontSize: '2.4cqw', lineHeight: 1.2, letterSpacing: '.34em', paddingLeft: '.34em' }}
          >
            METHOD<sup style={{ fontSize: '.4em', letterSpacing: 0 }}>™</sup>
          </span>
          <span className="mx-auto mt-[1.2cqw] block h-px w-[84%]" style={divider} />
        </div>

        {/* Tiêu đề + lời dẫn */}
        <div className="absolute text-center" style={{ left: '17%', top: '3.4%', width: '64%' }}>
          <h2
            className="isc-sans isc-w7 whitespace-nowrap"
            style={{ fontSize: '3.3cqw', lineHeight: 1.2, letterSpacing: '-.005em', textShadow: titleShadow }}
          >
            <span style={{ color: cream }}>5 bước từ phản ứng sinh tồn</span>
            <br />
            <span className="inline-block" style={{ ...goldGradient, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.8))' }}>
              đến lựa chọn có ý thức
            </span>
          </h2>
          <span className="mx-auto mt-[1.1cqw] block h-px w-[54%]" style={divider} />
          <p
            className="isc-serif isc-w5 mt-[1cqw] whitespace-nowrap italic"
            style={{ fontSize: '1.85cqw', lineHeight: 1.4, color: ivory, textShadow: softShadow }}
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
                className="isc-serif isc-w5 inline-block"
                style={{
                  ...goldGradient,
                  fontSize: `${3.4 * scale}cqw`,
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 8px rgba(232,185,94,.35))',
                }}
              >
                {n}
              </span>
              <div className="min-w-0" style={{ marginLeft: `${1 * scale}cqw` }}>
                <p
                  className="isc-serif isc-w6 whitespace-nowrap"
                  style={{ fontSize: `${2.1 * scale}cqw`, lineHeight: 1.1, letterSpacing: '.05em', color: ivory, textShadow: softShadow }}
                >
                  <span style={{ color: gold, marginRight: `${0.55 * scale}cqw` }}>—</span>
                  {title}
                </p>
                <p
                  className="isc-serif isc-w5 whitespace-nowrap italic"
                  style={{ marginTop: `${0.2 * scale}cqw`, fontSize: `${1.5 * scale}cqw`, lineHeight: 1.15, color: ivory, opacity: 0.95, textShadow: softShadow }}
                >
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Câu kết */}
        <div className="absolute text-center" style={{ left: '8%', width: '58%', top: '85.8%' }}>
          <p
            className="isc-serif isc-w5 whitespace-nowrap italic"
            style={{ fontSize: '2.7cqw', lineHeight: 1.2, color: '#F3D98F', textShadow: softShadow }}
          >
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <div className="mx-auto mt-[1cqw] flex w-[78%] items-center gap-[1.2cqw]">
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
            <span className="isc-serif isc-w6 text-lg leading-tight" style={{ letterSpacing: '.1em' }}>
              INNER SAFETY
              <br />
              METHOD™
            </span>
          </div>
        </div>

        <div className="px-5 pb-8 pt-2 text-center sm:px-8">
          <h2 className="isc-sans isc-w7 text-[clamp(26px,6.4vw,38px)] leading-[1.2]">
            <span className="text-[#F7EBD3]">5 bước từ phản ứng sinh tồn</span>
            <br />
            <span className="text-[#F3C65A]">đến lựa chọn có ý thức</span>
          </h2>
          <p className="isc-serif isc-w5 mt-4 text-lg italic leading-relaxed text-[#F4EBDD]/90 sm:text-xl">
            Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành và bắt đầu lựa chọn khác đi.
          </p>

          <ol className="mt-6 space-y-3 text-left">
            {[...steps].reverse().map(({ n, title, desc }, i) => (
              <li
                key={n}
                className="flex items-center gap-4 rounded-lg border border-[#E8B95E]/30 bg-black/30 px-4 py-3"
                style={{ marginLeft: `${i * 10}px` }}
              >
                <span className="isc-serif isc-w5 text-3xl text-[#E8B95E]">{n}</span>
                <div>
                  <p className="isc-serif isc-w6 text-lg tracking-wide text-[#F4EBDD] sm:text-xl">— {title}</p>
                  <p className="isc-serif isc-w5 text-base italic leading-snug text-[#F4EBDD]/90">{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="isc-serif isc-w5 mt-7 text-2xl italic leading-snug text-[#F3D98F] sm:text-3xl">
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
