import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import backgroundImage from '@assets/Mystic Stairway to the Golden Portal.png';

const FONT_ID = 'solution-section-fonts';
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

const glow = '0 0 14px rgba(232,185,94,.45), 0 2px 6px rgba(0,0,0,.7)';
const softShadow = '0 2px 6px rgba(0,0,0,.85)';

/*
 * Toạ độ tính theo % của ảnh nền 1672 x 941.
 * Mỗi bước nằm trên phần mặt đứng (riser) của một bậc thang trong ảnh.
 */
const steps = [
  { n: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', left: 53.6, top: 37.6, width: 20.4, height: 7.0 },
  { n: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', left: 42.6, top: 45.0, width: 26.0, height: 7.4 },
  { n: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', left: 33.6, top: 52.9, width: 28.0, height: 8.2 },
  { n: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', left: 23.4, top: 61.7, width: 34.0, height: 9.0 },
  { n: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhìn rõ điều đang xảy ra', left: 11.6, top: 71.4, width: 38.0, height: 9.8 },
];

const divider: CSSProperties = {
  background: 'linear-gradient(90deg, transparent, #DFAE4F, transparent)',
};

export function SolutionSection() {
  useFonts();

  return (
    <section className="bg-[#0b0705] px-4 py-10 text-[#F4EBDD] sm:px-6 lg:py-16" style={{ fontFamily: sans }}>
      {/* ───────── Desktop: bố cục y hệt ảnh mẫu ───────── */}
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
              'linear-gradient(90deg, rgba(8,5,3,.28) 0%, rgba(8,5,3,.12) 40%, rgba(8,5,3,.04) 70%, rgba(8,5,3,0) 100%)',
          }}
        />

        {/* Tên phương pháp (logo đã có sẵn trong ảnh nền) */}
        <div className="absolute text-center" style={{ left: '4.6%', top: '32.6%', width: '20%' }}>
          <div
            style={{
              ...goldGradient,
              fontFamily: serif,
              fontWeight: 500,
              fontSize: '2.75cqw',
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
              fontWeight: 500,
              fontSize: '2.35cqw',
              lineHeight: 1.15,
              letterSpacing: '.3em',
              paddingLeft: '.3em',
            }}
          >
            METHOD<sup style={{ fontSize: '.4em', letterSpacing: 0 }}>™</sup>
          </div>
          <span className="mx-auto mt-[1.2cqw] block h-px w-[100%]" style={divider} />
        </div>

        {/* Tiêu đề + lời dẫn */}
        <div className="absolute text-center" style={{ left: '24%', top: '3.6%', width: '50%' }}>
          <h2
            className="uppercase"
            style={{
              fontFamily: serif,
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: 'clamp(20px, 3.15cqw, 52px)',
              lineHeight: 1.12,
              letterSpacing: '.02em',
              textShadow: softShadow,
            }}
          >
            <span style={{ color: ivory }}>5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
            <br />
            <span style={{ ...goldGradient }}>ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
          </h2>
          <span className="mx-auto mt-[1cqw] block h-px w-[68%]" style={divider} />
          <p
            className="mt-[1cqw] italic"
            style={{
              fontFamily: serif,
              fontWeight: 500,
              fontSize: '1.7cqw',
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
          {steps.map(({ n, title, desc, left, top, width, height }) => (
            <li
              key={n}
              className="absolute flex items-center"
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
            >
              <span
                style={{
                  ...goldGradient,
                  fontFamily: serif,
                  fontWeight: 500,
                  fontSize: '3.1cqw',
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 8px rgba(232,185,94,.45))',
                }}
              >
                {n}
              </span>
              <div className="ml-[.9cqw] min-w-0">
                <p className="whitespace-nowrap" style={{ fontFamily: serif, fontWeight: 600, fontSize: '1.8cqw', lineHeight: 1.1, letterSpacing: '.04em', color: ivory, textShadow: glow }}>
                  <span style={{ color: gold, marginRight: '.5cqw' }}>—</span>
                  {title}
                </p>
                <p className="mt-[.25cqw] whitespace-nowrap italic" style={{ fontFamily: serif, fontWeight: 500, fontSize: '1.2cqw', lineHeight: 1.15, color: ivory, opacity: 0.92, textShadow: softShadow }}>
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Câu kết */}
        <div className="absolute text-center" style={{ left: '11%', width: '52%', top: '85.2%' }}>
          <p className="italic" style={{ fontFamily: serif, fontWeight: 500, fontSize: '2.35cqw', lineHeight: 1.2, color: gold, textShadow: glow }}>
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
          <h2 className="text-[clamp(23px,5.8vw,38px)] font-semibold uppercase italic leading-tight" style={{ fontFamily: serif }}>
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
                  <p className="text-base font-semibold tracking-wide text-[#F4EBDD] sm:text-lg" style={{ fontFamily: serif }}>
                    — {title}
                  </p>
                  <p className="text-sm italic leading-snug text-[#F4EBDD]/85" style={{ fontFamily: serif }}>{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-7 text-xl italic leading-snug text-[#E8B95E] sm:text-2xl" style={{ fontFamily: serif }}>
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
