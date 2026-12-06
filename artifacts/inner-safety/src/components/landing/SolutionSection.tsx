import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Search, Heart, Sprout, Headphones, CirclePause, RefreshCw } from 'lucide-react';
import forestImage from '@assets/Meditative Forest Gateway.png';

// Cùng hệ font với Big Idea / Problem
const GOOGLE_FONT_ID = 'font-bf-display';
function useSectionFonts() {
  useEffect(() => {
    if (document.getElementById(GOOGLE_FONT_ID)) return;
    const link = document.createElement('link');
    link.id = GOOGLE_FONT_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap';
    document.head.appendChild(link);
  }, []);
}

const BODY_FONT = "'Be Vietnam Pro', sans-serif";
const DISPLAY_FONT = "'Playfair Display', Georgia, serif";

const GOLD = '#E6BE6A';
const GOLD_SOFT = '#F4D58D';
const IVORY = '#F3ECE0';

/* ───────── Icon tự vẽ (lucide không có) ───────── */
type IconProps = { className?: string; style?: CSSProperties };
const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};
function IconFlag(p: IconProps) {
  return (
    <svg {...svgProps} {...p}>
      <path d="M2.5 20.5 9 10l3.5 5 3-4 5.5 9.5Z" />
      <path d="M9 10V3.5l4 1.8-4 1.7" />
    </svg>
  );
}
function IconRoots(p: IconProps) {
  return (
    <svg {...svgProps} {...p}>
      <path d="M12 3v7" />
      <path d="M12 10c0 3-4 4-6 10" />
      <path d="M12 10c0 3 4 4 6 10" />
      <path d="M12 10v11" />
      <path d="M12 13c-1 2-3 3-4 5" />
      <path d="M12 13c1 2 3 3 4 5" />
    </svg>
  );
}
function IconLotus(p: IconProps) {
  return (
    <svg {...svgProps} {...p}>
      <path d="M12 4c2.2 3 2.2 7.5 0 11.5C9.8 11.5 9.8 7 12 4Z" />
      <path d="M12 15.5C8 15.5 4.8 13 3.5 8.5c4 .2 7.5 2.5 8.5 7Z" />
      <path d="M12 15.5c4 0 7.2-2.5 8.5-7-4 .2-7.5 2.5-8.5 7Z" />
      <path d="M12 15.5c-3.5 1-7 .5-9.5-2 .5 3.5 4.5 6 9.5 6s9-2.5 9.5-6c-2.5 2.5-6 3-9.5 2Z" />
    </svg>
  );
}

/* ───────── Dữ liệu (đúng thứ tự trong mẫu: 05 trên cùng → 01 dưới cùng) ───────── */
// x, barL, barR, descX tính theo ảnh mẫu rộng 1672px; y là % chiều cao khung
const steps = [
  { num: '05', title: 'BƯỚC TỚI', desc: 'Từ hiểu mình → hành động ngoài đời', icon: IconFlag, y: 39.8, barL: 632, barR: 1470, descX: 1072 },
  { num: '04', title: 'LỰA CHỌN LẠI', desc: 'Từ phản ứng quen thuộc → cách sống mới', icon: Sprout, y: 47.6, barL: 592, barR: 1500, descX: 1072 },
  { num: '03', title: 'TRỞ VỀ GỐC RỄ', desc: 'Từ luật cũ → nhìn ra điều đang vận hành', icon: IconRoots, y: 55.9, barL: 545, barR: 1480, descX: 1070 },
  { num: '02', title: 'THẤU HIỂU', desc: 'Từ tự trách → hiểu điều bên trong đang cố bảo vệ', icon: Heart, y: 64.6, barL: 500, barR: 1555, descX: 1048 },
  { num: '01', title: 'NHẬN BIẾT', desc: 'Từ phản ứng tự động → nhận ra điều đang xảy ra', icon: Search, y: 73.3, barL: 455, barR: 1500, descX: 1018 },
];

const tools = [
  { icon: Headphones, lines: ['Hypnosis', 'hướng dẫn'] },
  { icon: CirclePause, lines: ['Tạo', 'khoảng dừng'] },
  { icon: IconLotus, lines: ['Kết nối', 'cơ thể'] },
  { icon: RefreshCw, lines: ['Củng cố', 'niềm tin mới'] },
];

const W = 1672;
const pctX = (x: number) => `${(x / W) * 100}%`;
const cq = (n: number) => `${n}cqw`;

/* ───────── Dải vàng kiểu nét cọ ───────── */
function Brush({ id, children, className, style, textStyle }: {
  id: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  textStyle?: CSSProperties;
}) {
  return (
    <div className={`relative flex items-center justify-center ${className ?? ''}`} style={style}>
      <svg
        aria-hidden
        viewBox="0 0 860 70"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ filter: 'drop-shadow(0 0 14px rgba(240,190,80,.45))' }}
      >
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#d79a22" />
            <stop offset=".25" stopColor="#f6d36b" />
            <stop offset=".6" stopColor="#f1c24f" />
            <stop offset="1" stopColor="#d9a02a" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${id})`}
          d="M4 36 L16 24 L8 14 L34 18 L60 8 L150 14 L300 7 L470 13 L640 6 L790 12 L840 4 L852 16 L844 30 L858 42 L842 52 L850 62 L780 56 L620 64 L450 58 L280 65 L140 59 L50 66 L22 58 L10 62 Z"
        />
      </svg>
      <p className="relative text-center font-bold" style={{ fontFamily: BODY_FONT, color: '#17110a', ...textStyle }}>
        {children}
      </p>
    </div>
  );
}

function Headline({ big, small }: { big: string; small: string }) {
  const f = { fontFamily: DISPLAY_FONT, letterSpacing: '0.02em' } as CSSProperties;
  return (
    <h2 className="font-semibold uppercase" style={{ ...f, fontSize: small, lineHeight: 1.18 }}>
      <span style={{ color: GOLD, fontSize: big, lineHeight: 0.8, verticalAlign: '-0.08em', marginRight: '0.12em' }}>5</span>
      <span style={{ color: IVORY }}>BƯỚC TỪ PHẢN ỨNG SINH TỒN</span>
      <br />
      <span style={{ color: IVORY }}>ĐẾN </span>
      <span style={{ color: GOLD }}>LỰA CHỌN CÓ Ý THỨC</span>
    </h2>
  );
}

const BANNER_TEXT = 'Bạn không cần đợi đến khi hết sợ mới bắt đầu sống.';
const SUB_TEXT =
  'Trong 7 ngày, Beyond Fear™ dẫn bạn đi qua một tiến trình giúp bạn nhận ra vòng lặp, hiểu điều nằm bên dưới và tạo ra một lựa chọn mới.';

export function SolutionSection() {
  useSectionFonts();

  return (
    <section className="relative bg-[#0D0817] py-16 text-[#F3ECE0] sm:py-20 lg:py-[110px]" style={{ fontFamily: BODY_FONT }}>
      <div className="mx-auto max-w-[1274px] px-5 sm:px-8 xl:px-0">
        {/* ═════════ DESKTOP: dựng lại đúng bố cục ảnh mẫu, co giãn theo chiều rộng khung ═════════ */}
        <div
          className="relative hidden aspect-[1672/941] w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#07100a] lg:block"
          style={{ containerType: 'inline-size' }}
        >
          <img
            src={forestImage}
            alt="Người phụ nữ ngẩng mặt đón ánh sáng bên những bậc thang dẫn lên cánh cổng vàng trong khu rừng"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'left center' }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(4,10,6,0) 0%, rgba(4,10,6,.25) 28%, rgba(4,10,6,.72) 45%, rgba(4,10,6,.88) 100%)',
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,10,6,.55) 0%, rgba(4,10,6,0) 30%, rgba(4,10,6,0) 70%, rgba(4,10,6,.55) 100%)',
            }}
          />

          {/* Eyebrow + headline */}
          <div className="absolute text-center" style={{ left: '38%', width: '50.5%', top: '2.6%' }}>
            <div className="flex items-center gap-[1.4cqw]">
              <span className="h-px flex-1" style={{ background: 'rgba(243,236,224,.45)' }} />
              <p
                className="uppercase"
                style={{ fontFamily: DISPLAY_FONT, fontSize: cq(1.45), letterSpacing: '0.24em', color: IVORY }}
              >
                INNER SAFETY METHOD™
              </p>
              <span className="h-px flex-1" style={{ background: 'rgba(243,236,224,.45)' }} />
            </div>
            <div style={{ marginTop: cq(1.3) }}>
              <Headline big={cq(5)} small={cq(2.9)} />
            </div>
          </div>

          {/* Dải vàng */}
          <Brush
            id="brushDesktop"
            className="absolute"
            style={{ left: '38.3%', width: '51.2%', top: '21.3%', height: '5.9%' }}
            textStyle={{ fontSize: cq(1.75) }}
          >
            {BANNER_TEXT}
          </Brush>

          {/* Câu giải thích */}
          <p
            className="absolute text-center"
            style={{
              left: '38.3%',
              width: '51%',
              top: '28.2%',
              fontSize: cq(1.35),
              lineHeight: 1.45,
              color: 'rgba(243,236,224,.82)',
              textWrap: 'balance',
            }}
          >
            {SUB_TEXT}
          </p>

          {/* 5 bậc */}
          <ol aria-label="5 bước">
            {steps.map((s) => (
              <li
                key={s.num}
                data-testid={`method-step-${s.num}`}
                className="absolute inset-x-0"
                style={{ top: `${s.y}%`, height: '7.4%', transform: 'translateY(-50%)' }}
              >
                {/* thanh dài */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 rounded-full"
                  style={{
                    left: pctX(s.barL),
                    right: pctX(W - s.barR),
                    background: 'rgba(8,14,9,.38)',
                    border: '1px solid rgba(230,190,106,.28)',
                    backdropFilter: 'blur(2px)',
                  }}
                />
                {/* viên bên trái: icon + số + tên */}
                <div
                  className="absolute inset-y-0 flex items-center rounded-full"
                  style={{
                    left: pctX(s.barL),
                    gap: cq(1.4),
                    paddingRight: cq(2.2),
                    background: 'rgba(8,14,9,.62)',
                    border: '1px solid rgba(230,190,106,.55)',
                    boxShadow: '0 0 18px rgba(230,190,106,.12)',
                  }}
                >
                  <span
                    className="flex h-full aspect-[1.25/1] shrink-0 items-center justify-center rounded-full"
                    style={{ color: GOLD_SOFT, borderRight: '1px solid rgba(230,190,106,.25)' }}
                  >
                    <s.icon className="" style={{ width: cq(2.6), height: cq(2.6) }} />
                  </span>
                  <span style={{ fontSize: cq(2.35), fontWeight: 500, color: GOLD_SOFT, lineHeight: 1 }}>{s.num}</span>
                  <span
                    className="whitespace-nowrap font-bold"
                    style={{ fontSize: cq(1.7), color: GOLD_SOFT, letterSpacing: '0.01em', marginLeft: cq(0.9) }}
                  >
                    {s.title}
                  </span>
                </div>
                {/* vạch + mô tả */}
                <span
                  aria-hidden
                  className="absolute"
                  style={{
                    left: pctX(s.descX - 28),
                    top: '22%',
                    height: '56%',
                    width: 1,
                    background: 'rgba(243,236,224,.35)',
                  }}
                />
                <p
                  className="absolute top-1/2 whitespace-nowrap"
                  style={{ left: pctX(s.descX), transform: 'translateY(-50%)', fontSize: cq(1.3), color: IVORY }}
                >
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>

          {/* Dải 4 công cụ */}
          <div
            className="absolute grid items-stretch"
            style={{
              left: '9.9%',
              width: '80.4%',
              top: '81%',
              height: '14.4%',
              gridTemplateColumns: '408fr 229fr 241fr 217fr 250fr',
              borderRadius: cq(2.3),
              border: '1px solid rgba(230,190,106,.5)',
              background: 'rgba(8,14,9,.5)',
              backdropFilter: 'blur(3px)',
              boxShadow: '0 0 24px rgba(230,190,106,.12)',
            }}
          >
            <p
              className="flex items-center"
              style={{ paddingLeft: cq(3.4), fontFamily: DISPLAY_FONT, fontSize: cq(1.75), lineHeight: 1.3, color: IVORY }}
            >
              <span>
                Bốn công cụ thực hành
                <br />
                xuyên suốt hành trình
              </span>
            </p>
            {tools.map((t) => (
              <div
                key={t.lines.join(' ')}
                className="flex flex-col items-center justify-center text-center"
                style={{ borderLeft: '1px solid rgba(243,236,224,.28)', margin: '1.4cqw 0', gap: cq(0.5) }}
              >
                <t.icon aria-hidden style={{ width: cq(2.6), height: cq(2.6), color: GOLD_SOFT }} strokeWidth={1.4} />
                <span style={{ fontSize: cq(1.4), lineHeight: 1.25, color: IVORY }}>
                  {t.lines[0]}
                  <br />
                  {t.lines[1]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ═════════ MOBILE / TABLET: xếp dọc, cùng chữ và cùng kiểu ═════════ */}
        <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#07100a] lg:hidden">
          <div className="relative h-[280px] sm:h-[380px]">
            <img
              src={forestImage}
              alt="Người phụ nữ ngẩng mặt đón ánh sáng bên những bậc thang dẫn lên cánh cổng vàng trong khu rừng"
              className="h-full w-full object-cover"
              style={{ objectPosition: '25% center' }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(7,16,10,.1) 40%, #07100a 100%)' }}
            />
          </div>

          <div className="relative -mt-10 px-5 pb-10 text-center sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1" style={{ background: 'rgba(243,236,224,.45)' }} />
              <p className="text-[11px] uppercase tracking-[0.22em] sm:text-sm" style={{ fontFamily: DISPLAY_FONT }}>
                INNER SAFETY METHOD™
              </p>
              <span className="h-px flex-1" style={{ background: 'rgba(243,236,224,.45)' }} />
            </div>

            <div className="mt-5">
              <Headline big="1.5em" small="clamp(24px, 6.6vw, 40px)" />
            </div>

            <Brush
              id="brushMobile"
              className="mt-6 min-h-[64px] px-6 py-3"
              textStyle={{ fontSize: 'clamp(15px, 4vw, 20px)', lineHeight: 1.3 }}
            >
              {BANNER_TEXT}
            </Brush>

            <p className="mt-5 text-sm leading-relaxed text-[#F3ECE0]/80 sm:text-base">{SUB_TEXT}</p>

            <ol className="mt-8 space-y-3 text-left">
              {steps.map((s) => (
                <li
                  key={s.num}
                  className="rounded-2xl px-4 py-3"
                  style={{ background: 'rgba(8,14,9,.55)', border: '1px solid rgba(230,190,106,.4)' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                      style={{ border: '1px solid rgba(230,190,106,.55)', color: GOLD_SOFT }}
                    >
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="text-2xl font-medium" style={{ color: GOLD_SOFT }}>
                      {s.num}
                    </span>
                    <span className="text-lg font-bold" style={{ color: GOLD_SOFT }}>
                      {s.title}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-snug sm:text-base">{s.desc}</p>
                </li>
              ))}
            </ol>

            <div
              className="mt-8 rounded-3xl px-4 py-6"
              style={{ border: '1px solid rgba(230,190,106,.5)', background: 'rgba(8,14,9,.5)' }}
            >
              <p className="mb-5 text-lg leading-snug" style={{ fontFamily: DISPLAY_FONT }}>
                Bốn công cụ thực hành xuyên suốt hành trình
              </p>
              <ul className="grid grid-cols-2 gap-5">
                {tools.map((t) => (
                  <li key={t.lines.join(' ')} className="flex flex-col items-center gap-2 text-center text-sm sm:text-base">
                    <t.icon aria-hidden className="h-7 w-7" style={{ color: GOLD_SOFT }} strokeWidth={1.4} />
                    <span>
                      {t.lines[0]}
                      <br />
                      {t.lines[1]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
