import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import backgroundImage from '@assets/Mystic Stairway to the Golden Portal.png';

// Cùng hệ font với các section Hero / Problem / Big Idea
const FONT_ID = 'isc-solution-fonts-v3';
function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';
    document.head.appendChild(link);
  }, []);
}

const sans = "'Be Vietnam Pro', sans-serif";
const serif = "'Playfair Display', Georgia, serif";
const ivory = '#F4EBDD';
const cream = '#F7EBD3';
const gold = '#E8B95E';

const goldGradient: CSSProperties = {
  background: 'linear-gradient(180deg, #FFE7AE 0%, #F3C65A 55%, #E2A92F 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const textShadow = '0 2px 8px rgba(0,0,0,.9), 0 0 2px rgba(0,0,0,.6)';
const goldGlow = '0 0 16px rgba(232,185,94,.35), 0 2px 8px rgba(0,0,0,.9)';

/*
 * Toạ độ tính theo % của ảnh nền 1672 x 941.
 * Mỗi bước nằm trên mặt đứng (riser) của một bậc thang trong ảnh.
 * `scale` thu nhỏ nhẹ ở các bậc trên cùng vì chỗ trống hẹp hơn (và tránh tà áo của nhân vật).
 */
const steps = [
  { n: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', left: 52.4, top: 37.4, width: 22.0, height: 7.2, scale: 0.82 },
  { n: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', left: 41.4, top: 44.9, width: 28.5, height: 7.6, scale: 0.95 },
  { n: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', left: 32.4, top: 52.8, width: 31.0, height: 8.4, scale: 1 },
  { n: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', left: 21.6, top: 61.6, width: 38.0, height: 9.2, scale: 1 },
  { n: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhìn rõ điều đang xảy ra', left: 9.8, top: 71.3, width: 42.0, height: 10.0, scale: 1 },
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
        .isc-root .isc-serif { font-family: 'Playfair Display', Georgia, serif !important; }
        .isc-root .isc-w4 { font-weight: 400 !important; }
        .isc-root .isc-w5 { font-weight: 500 !important; }
        .isc-root .isc-w6 { font-weight: 600 !important; }
        .isc-root .isc-w7 { font-weight: 700 !important; }
      `}</style>

      {/* ───────── Desktop ───────── */}
      <div
        className="relative mx-auto hidden w-full max-w-[1400px] overflow-hidden rounded-xl border border-white/10 lg:block"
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
              'linear-gradient(90deg, rgba(8,5,3,.34) 0%, rgba(8,5,3,.16) 45%, rgba(8,5,3,0) 78%)',
          }}
        />

        {/* Tên phương pháp (biểu tượng đã có sẵn trong ảnh nền) */}
        <div className="absolute text-center" style={{ left: '2.2%', top: '32.2%', width: '24.4%' }}>
          <span
            className="isc-sans isc-w7 inline-block whitespace-nowrap"
            style={{ ...goldGradient, fontSize: '2.35cqw', lineHeight: 1.15, letterSpacing: '.1em', paddingLeft: '.1em' }}
          >
            INNER SAFETY
          </span>
          <br />
          <span
            className="isc-sans isc-w6 inline-block whitespace-nowrap"
            style={{ ...goldGradient, fontSize: '1.95cqw', lineHeight: 1.25, letterSpacing: '.42em', paddingLeft: '.42em' }}
          >
            METHOD<sup style={{ fontSize: '.45em', letterSpacing: 0 }}>™</sup>
          </span>
          <span className="mx-auto mt-[1.1cqw] block h-px w-[86%]" style={divider} />
        </div>

        {/* Tiêu đề + lời dẫn */}
        <div className="absolute text-center" style={{ left: '17%', top: '3.2%', width: '64%' }}>
          <h2
            className="isc-sans isc-w7 whitespace-nowrap"
            style={{ fontSize: '3.35cqw', lineHeight: 1.2, letterSpacing: '-.005em', textShadow }}
          >
            <span style={{ color: cream }}>5 bước từ phản ứng sinh tồn</span>
            <br />
            <span className="inline-block" style={{ ...goldGradient, textShadow: 'none', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.85))' }}>
              đến lựa chọn có ý thức
            </span>
          </h2>
          <span className="mx-auto mt-[1.1cqw] block h-px w-[56%]" style={divider} />
          <p
            className="isc-serif isc-w5 mt-[1.1cqw] whitespace-nowrap italic"
            style={{ fontSize: '1.8cqw', lineHeight: 1.45, color: ivory, textShadow }}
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
                className="isc-sans isc-w5 inline-block"
                style={{
                  ...goldGradient,
                  fontSize: `${3.1 * scale}cqw`,
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 8px rgba(232,185,94,.4)) drop-shadow(0 2px 4px rgba(0,0,0,.8))',
                }}
              >
                {n}
              </span>
              <div className="min-w-0" style={{ marginLeft: `${0.9 * scale}cqw` }}>
                <p
                  className="isc-sans isc-w6 whitespace-nowrap"
                  style={{ fontSize: `${1.75 * scale}cqw`, lineHeight: 1.15, letterSpacing: '.04em', color: ivory, textShadow: goldGlow }}
                >
                  <span style={{ color: gold, marginRight: `${0.5 * scale}cqw` }}>—</span>
                  {title}
                </p>
                <p
                  className="isc-sans isc-w4 whitespace-nowrap"
                  style={{ marginTop: `${0.25 * scale}cqw`, fontSize: `${1.2 * scale}cqw`, lineHeight: 1.2, color: ivory, textShadow }}
                >
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Câu kết */}
        <div className="absolute text-center" style={{ left: '6.4%', width: '62%', top: '85.6%' }}>
          <p
            className="isc-serif isc-w5 whitespace-nowrap italic"
            style={{ fontSize: '2.45cqw', lineHeight: 1.2, color: '#F3D98F', textShadow: goldGlow }}
          >
            Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.
          </p>
          <div className="mx-auto mt-[1.1cqw] flex w-[80%] items-center gap-[1.2cqw]">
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
            <span className="isc-sans isc-w7 text-sm leading-tight" style={{ letterSpacing: '.12em' }}>
              INNER SAFETY
              <br />
              METHOD™
            </span>
          </div>
        </div>

        <div className="px-5 pb-8 pt-2 text-center sm:px-8">
          <h2 className="isc-sans isc-w7 text-[clamp(26px,6.6vw,40px)] leading-[1.2]">
            <span className="text-[#F7EBD3]">5 bước từ phản ứng sinh tồn</span>
            <br />
            <span className="text-[#F3C65A]">đến lựa chọn có ý thức</span>
          </h2>
          <p className="isc-serif isc-w5 mt-4 text-base italic leading-relaxed text-[#F4EBDD]/90 sm:text-lg">
            Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành và bắt đầu lựa chọn khác đi.
          </p>

          <ol className="mt-6 space-y-3 text-left">
            {[...steps].reverse().map(({ n, title, desc }, i) => (
              <li
                key={n}
                className="flex items-center gap-4 rounded-lg border border-[#E8B95E]/30 bg-black/30 px-4 py-3"
                style={{ marginLeft: `${i * 10}px` }}
              >
                <span className="isc-sans isc-w5 text-3xl text-[#E8B95E]">{n}</span>
                <div>
                  <p className="isc-sans isc-w6 text-base tracking-wide text-[#F4EBDD] sm:text-lg">— {title}</p>
                  <p className="isc-sans isc-w4 mt-0.5 text-sm leading-snug text-[#F4EBDD]/85">{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="isc-serif isc-w5 mt-7 text-xl italic leading-snug text-[#F3D98F] sm:text-2xl">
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
