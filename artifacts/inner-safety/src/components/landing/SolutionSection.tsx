
import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import { Heart, Search, Sprout } from 'lucide-react';
import backgroundImage from '@assets/Mystic Stairway to the Golden Portal.png';

const FONT_ID = 'solution-section-fonts';
function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';
    document.head.appendChild(link);
  }, []);
}

const serif = "'Playfair Display', Georgia, serif";
const sans = "'Be Vietnam Pro', sans-serif";
const ivory = '#F4EBDD';
const gold = '#E8B95E';

const steps = [
  { n: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', left: 51, top: 39.8, width: 39, icon: Sprout },
  { n: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', left: 39, top: 48.3, width: 51, icon: Sprout },
  { n: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', left: 31, top: 56.8, width: 58, icon: Sprout },
  { n: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', left: 24, top: 65.2, width: 66, icon: Heart },
  { n: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhìn rõ điều đang xảy ra', left: 17, top: 73.7, width: 73, icon: Search },
];

const headlineStyle: CSSProperties = {
  fontFamily: serif,
  fontSize: 'clamp(20px, 2.55cqw, 43px)',
  lineHeight: 1.12,
  letterSpacing: '.025em',
  fontWeight: 500,
};

export function SolutionSection() {
  useFonts();
  return (
    <section className="bg-[#0b0705] px-4 py-10 text-[#F4EBDD] sm:px-6 lg:py-16" style={{ fontFamily: sans }}>
      <div
        className="relative mx-auto hidden w-full max-w-[1274px] overflow-hidden rounded-xl border border-white/10 lg:block"
        style={{ aspectRatio: '1672 / 941', containerType: 'inline-size', background: '#100a06' }}
      >
        <img src={backgroundImage} alt="Người phụ nữ quay lưng bước lên những bậc thang hướng về cánh cổng ánh vàng" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(8,5,3,.12) 0%, rgba(8,5,3,.08) 20%, rgba(8,5,3,.22) 48%, rgba(8,5,3,.12) 100%)' }} />

        {/* Biểu tượng và tên phương pháp */}
        <div className="absolute text-center" style={{ left: '3.1%', top: '32.5%', width: '17.5%', color: gold }}>
          <div style={{ fontFamily: serif, fontSize: '1.8cqw', lineHeight: 1.12, letterSpacing: '.045em' }}>
            INNER SAFETY<br />METHOD™
          </div>
          <span className="mt-[1.1cqw] h-px w-[82%]" style={{ background: 'linear-gradient(90deg, transparent, #DFAE4F, transparent)' }} />
        </div>

        {/* Tiêu đề và lời dẫn */}
        <div className="absolute text-center" style={{ left: '25.7%', top: '4.1%', width: '52.5%' }}>
          <h2 className="uppercase" style={headlineStyle}>
            <span style={{ color: ivory, fontStyle: 'italic' }}>5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span><br />
            <span style={{ color: gold, fontStyle: 'italic', fontWeight: 600 }}>ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
          </h2>
          <span className="mx-auto mt-[1.05cqw] block h-px w-[59%]" style={{ background: 'linear-gradient(90deg, transparent, #DFAE4F, transparent)' }} />
          <p className="mt-[.8cqw] text-center italic" style={{ fontFamily: serif, fontSize: '1.45cqw', lineHeight: 1.45, color: ivory }}>
            Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành<br />và bắt đầu lựa chọn khác đi.
          </p>
        </div>

        {/* Năm bậc theo bố cục mẫu */}
        <ol aria-label="5 bước từ phản ứng sinh tồn đến lựa chọn có ý thức">
          {steps.map(({ n, title, desc, left, top, width, icon: Icon }) => (
            <li key={n} className="absolute flex items-center" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: '7.6%' }}>
              <div className="flex h-full w-full items-center rounded-[999px] border px-[1.2cqw]" style={{ borderColor: 'rgba(232,185,94,.34)', background: 'rgba(18,11,6,.46)', boxShadow: '0 0 12px rgba(232,185,94,.08)' }}>
                <span className="mr-[.75cqw] inline-flex h-[70%] aspect-square items-center justify-center rounded-full" style={{ color: gold, border: '1px solid rgba(232,185,94,.45)' }}>
                  <Icon style={{ width: '1.65cqw', height: '1.65cqw' }} strokeWidth={1.35} />
                </span>
                <span style={{ fontFamily: serif, fontSize: '2.25cqw', color: gold, lineHeight: 1 }}>{n}</span>
                <span className="ml-[.8cqw] whitespace-nowrap" style={{ fontFamily: serif, fontSize: '1.67cqw', letterSpacing: '.025em', color: ivory }}>{title}</span>
                <span className="mx-[.9cqw] h-[52%] w-px shrink-0" style={{ background: 'rgba(244,235,221,.38)' }} />
                <span className="whitespace-nowrap italic" style={{ fontFamily: serif, fontSize: '1.15cqw', color: ivory }}>{desc}</span>
              </div>
            </li>
          ))}
        </ol>

        {/* Câu kết */}
        <div className="absolute text-center" style={{ left: '12%', width: '76%', top: '86.5%' }}>
          <p className="italic" style={{ fontFamily: serif, fontSize: '2.05cqw', color: ivory }}>Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.</p>
          <div className="mx-auto mt-[1.05cqw] flex w-[56%] items-center gap-[1.4cqw]">
            <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #DFAE4F)' }} />
            <span style={{ color: gold, fontSize: '2cqw', lineHeight: 1 }}>✦</span>
            <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #DFAE4F, transparent)' }} />
          </div>
        </div>
      </div>

      {/* Bản điện thoại */}
      <div className="mx-auto overflow-hidden rounded-2xl border border-white/10 lg:hidden" style={{ maxWidth: 720, background: '#100a06' }}>
        <div className="relative h-[280px] sm:h-[400px]">
          <img src={backgroundImage} alt="Người phụ nữ quay lưng bước lên những bậc thang hướng về cánh cổng ánh vàng" className="h-full w-full object-cover" style={{ objectPosition: '68% center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(8,5,3,.02) 30%, #100a06 100%)' }} />
          <div className="absolute bottom-4 left-4 flex items-center gap-3" style={{ color: gold }}>
            <svg viewBox="0 0 200 200" className="h-14 w-14" fill="none" aria-hidden>
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="5" /><path d="M100 31 167 147H33L100 31Z" stroke="currentColor" strokeWidth="5" /><circle cx="100" cy="111" r="28" stroke="currentColor" strokeWidth="5" /><circle cx="100" cy="177" r="6" fill="currentColor" />
            </svg>
            <span style={{ fontFamily: serif, letterSpacing: '.06em' }}>INNER SAFETY<br />METHOD™</span>
          </div>
        </div>
        <div className="px-5 pb-8 pt-2 text-center sm:px-8">
          <h2 className="text-[clamp(23px,5.8vw,38px)] uppercase italic leading-tight" style={{ fontFamily: serif }}>
            <span className="text-[#F4EBDD]">5 BƯỚC TỪ PHẢN ỨNG SINH TỒN</span><br /><span className="text-[#E8B95E]">ĐẾN LỰA CHỌN CÓ Ý THỨC</span>
          </h2>
          <p className="mt-4 text-sm italic leading-relaxed text-[#F4EBDD]/90 sm:text-base" style={{ fontFamily: serif }}>Một lối ra rõ ràng để bạn nhìn ra vòng lặp, hiểu điều đang vận hành và bắt đầu lựa chọn khác đi.</p>
          <ol className="mt-6 space-y-3 text-left">
            {steps.map(({ n, title, desc, icon: Icon }) => (
              <li key={n} className="flex items-center gap-3 rounded-xl border border-[#E8B95E]/40 bg-black/30 px-3 py-3">
                <Icon className="h-5 w-5 shrink-0 text-[#E8B95E]" strokeWidth={1.4} />
                <span className="font-serif text-xl text-[#E8B95E]">{n}</span>
                <span className="shrink-0 font-serif text-sm text-[#F4EBDD] sm:text-base">{title}</span>
                <span className="text-xs italic leading-snug text-[#F4EBDD]/85 sm:text-sm">{desc}</span>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-lg italic leading-snug text-[#F4EBDD] sm:text-xl" style={{ fontFamily: serif }}>Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.</p>
          <div className="mx-auto mt-3 flex w-3/4 items-center gap-3 text-[#E8B95E]"><span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8B95E]" /><span>✦</span><span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8B95E]" /></div>
        </div>
      </div>
    </section>
  );
}


0 triệu đồng
