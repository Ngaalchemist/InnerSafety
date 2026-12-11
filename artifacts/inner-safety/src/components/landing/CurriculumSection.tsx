import { useEffect } from "react";
import {
  Heart,
  Compass,
  DoorOpen,
  Eye,
  Shield,
  TreeDeciduous,
  PencilLine,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const FONT_ID = "font-beyond-fear-curriculum";
function useCurriculumFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,400;1,8..60,500&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const cards = [
  {
    day: 1,
    Icon: Eye,
    title: "Nhận diện phản ứng quen thuộc",
    milestone: "Nhận biết",
    points: [
      "Nhận ra những phản ứng thường xuất hiện khi gặp điều chưa chắc chắn",
      "Phân biệt điều đang xảy ra với cách mình đang diễn giải tình huống",
      "Tạo khoảng dừng trước khi phản ứng",
    ],
    note: ["→ Cơ thể trước, câu chuyện sau."],
  },
  {
    day: 2,
    Icon: Shield,
    title: "Xây điểm tựa bên trong",
    milestone: "Vững vàng",
    points: [
      "Khám phá những nỗi sợ liên quan đến nguồn lực và sự thuộc về",
      "Nhận ra điều gì khiến bạn dễ quay về lựa chọn quen thuộc",
      "Bắt đầu xây điểm tựa từ bên trong",
    ],
    note: ["Xác định điều giúp mình vững vàng hơn khi lựa chọn."],
  },
  {
    day: 3,
    Icon: Heart,
    title: "Cho phép mình cảm nhận",
    milestone: "Cảm nhận",
    points: [
      "Nhận ra cảm xúc không phải là con người bạn hay một mệnh lệnh phải làm theo",
      "Lắng nghe điều cảm xúc đang muốn cho bạn biết",
      "Khám phá mong muốn, khả năng đón nhận và điều mình thật sự cần",
    ],
    note: ["Tôi được phép cảm.", "Tôi được phép muốn.", "Tôi được phép đón nhận."],
  },
  {
    day: 4,
    Icon: Compass,
    title: "Lấy lại quyền lựa chọn",
    milestone: "Lựa chọn",
    points: [
      "Nhận ra nơi bạn đang trao quyền quyết định cho người khác",
      "Thấy cách nỗi sợ bị phán xét ảnh hưởng đến lựa chọn của mình",
      "Thực hành ranh giới và một lựa chọn nhỏ thực sự thuộc về bạn",
    ],
  },
  {
    day: 5,
    Icon: TreeDeciduous,
    title: "Hiểu gốc của vòng lặp",
    milestone: "Thấu hiểu",
    points: [
      "Theo dấu một phản ứng từ tình huống → phản ứng → cảm xúc → câu chuyện → niềm tin",
      "Nhận ra phần nào trong bạn đang cố bảo vệ mình",
      "Khám phá nhu cầu chưa được đáp ứng phía sau vòng lặp",
      "Tìm một cách trưởng thành hơn để đáp ứng nhu cầu đó",
    ],
    note: ["Ứng dụng sâu: mối quan hệ với tiền"],
  },
  {
    day: 6,
    Icon: PencilLine,
    title: "Viết lại luật cũ",
    milestone: "Thay đổi",
    points: [
      "Nhận ra những “luật ngầm” bạn đã sống theo",
      "Kiểm tra xem chúng còn đúng với mình hôm nay không",
      "Chọn một niềm tin / nguyên tắc mới",
      "Thử lựa chọn mới bằng một hành động thực tế",
    ],
  },
  {
    day: 7,
    Icon: DoorOpen,
    title: "Bước tới",
    milestone: "Hành động",
    points: [
      "Tổng hợp những gì bạn nhận ra trong 6 ngày trước",
      "Chuyển insight thành một lựa chọn và hành động thật",
      "Cam kết một bước cụ thể trong 72 giờ",
      "Tiếp tục bước tới ngay cả khi nỗi sợ vẫn còn",
    ],
    note: ["Bắt đầu dù còn sợ."],
  },
];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.12 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 34, scale: 0.96, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const css = `
  .curriculum-section {
    --curriculum-bg: #0D0916;
    --curriculum-gold: ${GOLD};
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color: #F6EFE6;
    /* Không tô nền riêng: dùng nền chung của trang để không lộ đường ngăn với section trên và dưới */
    background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .curriculum-section, .curriculum-section * { box-sizing: border-box; }
  .curriculum-section .cur-serif { font-family: 'Source Serif 4', Georgia, serif !important; }
  .curriculum-section .cur-cream,
  .curriculum-section .cur-gold {
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  }
  .curriculum-section .cur-cream { background-image: linear-gradient(180deg, #FFFDF8 0%, #F0E4D8 100%); }
  .curriculum-section .cur-gold { background-image: linear-gradient(180deg, #FFE598 0%, #E8A73E 100%); }

  .cur-sky {
    position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none;
    background:
      radial-gradient(ellipse 35% 20% at 5% 30%, rgba(147,74,145,.27), transparent 72%),
      radial-gradient(ellipse 34% 22% at 96% 26%, rgba(120,61,143,.28), transparent 72%),
      radial-gradient(ellipse 50% 30% at 50% 80%, rgba(170,87,46,.14), transparent 75%);
    /* Mờ dần ở mép trên và dưới để hoà vào nền chung, không còn đường cắt ngang */
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 82%, transparent 100%);
    mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 82%, transparent 100%);
  }
  .cur-cloud {
    position: absolute; width: 32vw; height: 14vw; border-radius: 50%;
    background: rgba(161,78,159,.16); filter: blur(55px); opacity: .7;
    animation: cur-cloud-drift 12s ease-in-out infinite alternate;
  }
  .cur-cloud-a { top: 2%; left: -15%; }
  .cur-cloud-b { top: 7%; right: -17%; animation-delay: -5s; }
  .cur-stars {
    position: absolute; inset: 0; opacity: .32;
    background-image: radial-gradient(1px 1px at 12% 18%, #f8d98c 90%, transparent),
      radial-gradient(1px 1px at 85% 13%, #f8d98c 90%, transparent),
      radial-gradient(1.5px 1.5px at 74% 38%, #fff0bb 90%, transparent),
      radial-gradient(1px 1px at 29% 42%, #f8d98c 90%, transparent),
      radial-gradient(1px 1px at 94% 52%, #f8d98c 90%, transparent);
    animation: cur-star-twinkle 5s ease-in-out infinite alternate;
  }

  .cur-inner { width: min(100% - 40px, 1580px); margin-inline: auto; position: relative; z-index: 1; }
  .cur-header { text-align: center; max-width: 1320px; margin: 0 auto; }
  .cur-eyebrow {
    display: flex; align-items: center; justify-content: center; gap: 20px;
    color: var(--curriculum-gold); font-size: 13px; font-weight: 700;
    letter-spacing: .28em; text-transform: uppercase;
  }
  .cur-eyebrow::before, .cur-eyebrow::after {
    content: ""; display: block; width: clamp(38px, 8vw, 140px); height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.9));
  }
  .cur-eyebrow::after { transform: scaleX(-1); }
  .cur-title {
    margin: 24px 0 0; font-size: clamp(30px, 4.05vw, 66px); line-height: 1.06;
    font-weight: 800; letter-spacing: .035em; text-transform: uppercase;
    text-wrap: balance;
  }
  .cur-tagline {
    margin: 16px auto 0; color: #F7E9D2; font-size: clamp(20px, 1.8vw, 31px);
    line-height: 1.35; font-style: italic; font-weight: 400; text-wrap: balance;
  }
  .cur-intro {
    max-width: 1160px; margin: 20px auto 0; color: rgba(255,255,255,.87);
    font-size: clamp(14px, 1.08vw, 18px); line-height: 1.58; font-weight: 400;
  }
  .cur-divider { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 24px auto 20px; }
  .cur-divider::before, .cur-divider::after {
    content: ""; display: block; width: min(22vw, 220px); height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.8));
  }
  .cur-divider::after { transform: scaleX(-1); }
  .cur-divider span { color: var(--curriculum-gold); font-size: 18px; text-shadow: 0 0 14px rgba(245,197,96,.8); }

  .cur-path-wrap { position: relative; isolation: isolate; width: calc(100% - clamp(48px, 6vw, 96px)); margin-inline: auto; }
  .cur-road {
    position: absolute; left: 0; bottom: 0; width: 100%; height: calc(clamp(20px, 1.6vw, 28px) * 6 + 28px); overflow: visible;
    pointer-events: none; z-index: 0;
  }
  .cur-road path { fill: none; stroke: url(#curRoadGold); stroke-width: 1.15; opacity: .62; }
  .cur-grid {
    --rise: clamp(20px, 1.6vw, 28px);
    position: relative; z-index: 1; display: grid; grid-template-columns: repeat(7, minmax(0,1fr));
    align-items: stretch; gap: 10px; margin: 0 auto; padding: 0 8px 22px;
  }
  .cur-card-wrap {
    position: relative; min-width: 0; list-style: none; display: flex;
    margin-top: calc((6 - var(--day-index)) * var(--rise));
    margin-bottom: calc(var(--day-index) * var(--rise));
  }
  .cur-card {
    position: relative; display: flex; flex: 1; min-width: 0; min-height: 440px; flex-direction: column;
    padding: 17px 14px 20px; border: 1px solid rgba(245,197,96,.62); border-radius: 25px;
    background:
      radial-gradient(ellipse at 50% 0%, rgba(116,64,104,.22), transparent 68%),
      linear-gradient(165deg, rgba(45,27,48,.82), rgba(17,12,24,.94) 60%, rgba(13,9,22,.96));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.16), 0 0 22px rgba(229,168,83,.1);
    backdrop-filter: blur(8px); transform-origin: center bottom;
    transition: border-color .35s ease, box-shadow .35s ease, background .35s ease;
  }
  .cur-card::before {
    content: ""; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
    background: linear-gradient(120deg, rgba(255,229,163,.3), transparent 28%, transparent 72%, rgba(245,197,96,.24));
    opacity: .5; mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    padding: 1px; -webkit-mask-composite: xor; mask-composite: exclude;
  }
  .cur-card-wrap::after {
    content: ""; position: absolute; z-index: -1; left: -4%; right: -4%; bottom: -13px; height: 23px;
    border: 1px solid rgba(255,205,113,.88); border-radius: 50%;
    background: linear-gradient(180deg, rgba(255,205,113,.3), rgba(64,35,39,.92) 55%, #140e19);
    box-shadow: 0 0 18px rgba(255,193,88,.38), 0 8px 14px rgba(0,0,0,.55);
  }
  .cur-card-wrap::before {
    content: ""; position: absolute; z-index: -2; left: -14%; right: -14%; bottom: -18px; height: 25px;
    border-radius: 50%; background: rgba(255,175,75,.32); filter: blur(15px);
    animation: cur-platform-glow 3.4s ease-in-out infinite alternate;
    animation-delay: var(--day-delay);
  }
  .cur-icon-box {
    width: 68px; height: 68px; margin: 0 auto 8px; display: grid; place-items: center;
    color: #FFD66F; filter: drop-shadow(0 0 9px rgba(255,190,78,.58));
    animation: cur-icon-float 4s ease-in-out infinite;
    animation-delay: var(--day-delay);
  }
  .cur-day-label {
    color: var(--curriculum-gold); text-align: center; font-size: 15px; font-weight: 700;
    letter-spacing: .08em; text-transform: uppercase; margin: 0 0 7px;
  }
  .cur-card h3 {
    color: #FFF9ED; font-size: clamp(15px, 1.1vw, 19px); line-height: 1.24;
    font-weight: 800; text-align: center; text-transform: uppercase; margin: 0 auto 12px;
    min-height: 2.45em; text-wrap: balance;
  }
  .cur-milestone {
    align-self: center; color: #F7D994; border: 1px solid rgba(245,197,96,.72);
    border-radius: 999px; padding: 6px 13px; margin: 0 0 14px;
    font-size: 13px; line-height: 1.2; text-align: center;
    background: linear-gradient(180deg, rgba(245,197,96,.16), rgba(31,20,31,.52));
    box-shadow: inset 0 1px 0 rgba(255,233,175,.16), 0 0 10px rgba(245,197,96,.12);
  }
  .cur-points { display: grid; gap: 11px; list-style: none; padding: 0; margin: 0; }
  .cur-points li { display: grid; grid-template-columns: 9px minmax(0,1fr); gap: 8px; color: rgba(255,255,255,.91); font-size: 13px; line-height: 1.34; }
  .cur-points li::before {
    content: ""; width: 8px; height: 8px; margin-top: 5px; border-radius: 50%;
    background: var(--curriculum-gold); box-shadow: 0 0 9px rgba(245,197,96,.6);
  }
  .cur-card-wrap:hover .cur-card {
    border-color: #FFE39B; box-shadow: inset 0 1px 0 rgba(255,239,188,.28), 0 0 30px rgba(255,189,84,.24);
  }

  @keyframes cur-cloud-drift { from { transform: translate3d(-2%,0,0) scale(.96); } to { transform: translate3d(4%,3%,0) scale(1.08); } }
  @keyframes cur-star-twinkle { from { opacity: .18; } to { opacity: .48; } }
  @keyframes cur-icon-float { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-5px) rotate(2deg); } }
  @keyframes cur-platform-glow { from { opacity: .45; filter: blur(13px); } to { opacity: .9; filter: blur(19px); } }

  @media (max-width: 1439px) {
    .cur-grid { grid-template-columns: repeat(4, minmax(0,1fr)); gap: 16px; }
    .cur-path-wrap { width: 100%; }
    .cur-card-wrap { margin-top: 0; margin-bottom: 0; }
    .cur-card { min-height: 390px; }
    .cur-road { display: none; }
  }
  @media (max-width: 900px) {
    .cur-inner { width: min(100% - 32px, 720px); }
    .cur-grid { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 17px; }
    .cur-card { min-height: 390px; padding: 17px 15px 20px; }
    .cur-title { font-size: clamp(30px, 6.2vw, 52px); }
    .cur-intro { max-width: 700px; }
  }
  @media (max-width: 560px) {
    .cur-inner { width: min(100% - 28px, 430px); }
    .cur-eyebrow { gap: 10px; font-size: 10px; letter-spacing: .22em; }
    .cur-title { margin-top: 17px; font-size: clamp(28px, 9vw, 40px); line-height: 1.12; }
    .cur-tagline { font-size: 20px; margin-top: 13px; }
    .cur-intro { font-size: 14px; line-height: 1.58; margin-top: 14px; }
    .cur-divider { margin: 21px auto 18px; }
    .cur-grid { grid-template-columns: 1fr; max-width: 390px; gap: 20px; }
    .cur-card { min-height: 0; padding: 20px; }
    .cur-card h3 { font-size: 18px; min-height: 0; }
    .cur-icon-box { width: 58px; height: 58px; }
    .cur-points li { font-size: 14px; line-height: 1.45; }
  }
  @media (prefers-reduced-motion: reduce) {
    .curriculum-section *, .curriculum-section *::before, .curriculum-section *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
  }
`;

function DayCard({ day, Icon, title, milestone, points, note, index }: (typeof cards)[number] & { index: number }) {
  return (
    <motion.li
      className="cur-card-wrap"
      style={{ ["--day-index" as string]: index, ["--day-delay" as string]: `-${index * 0.35}s` }}
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
    >
      <article className="cur-card" aria-labelledby={`curriculum-day-${day}`}>
        <motion.div className="cur-icon-box" whileHover={{ scale: 1.12, rotate: 5 }} transition={{ type: "spring", stiffness: 260, damping: 13 }}>
          <Icon size={60} strokeWidth={1.45} aria-hidden="true" />
        </motion.div>
        <p className="cur-day-label">Day {day}</p>
        <h3 id={`curriculum-day-${day}`}>{title}</h3>
        <span className="cur-milestone">{milestone}</span>
        <ul className="cur-points">
          {points.map((point) => <li key={point}><span>{point}</span></li>)}
          {note && <li><strong>{note.map((line) => <span key={line} style={{ display: "block" }}>{line}</span>)}</strong></li>}
        </ul>
      </article>
    </motion.li>
  );
}

export function CurriculumSection() {
  useCurriculumFonts();
  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum" className="curriculum-section relative w-full py-20 sm:py-28 lg:py-40">
        <style>{css}</style>
        <div className="cur-sky" aria-hidden="true">
          <span className="cur-cloud cur-cloud-a" />
          <span className="cur-cloud cur-cloud-b" />
          <span className="cur-stars" />
        </div>

        <div className="cur-inner">
          <motion.header
            className="cur-header"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cur-eyebrow">BEYOND FEAR™</div>
            <h2 className="cur-title">
              <span className="cur-cream">7 NGÀY BƯỚC RA KHỎI </span>
              <span className="cur-gold">VÒNG LẶP SINH TỒN</span>
            </h2>
            <p className="cur-tagline cur-serif">
              Mỗi ngày một bước để nhận ra điều đang cầm lái — và lựa chọn lại cách bạn muốn sống.
            </p>
            <p className="cur-intro">
              Bạn không cần thay đổi mọi thứ trong một ngày. Trong khoảng 40–50 phút mỗi ngày, bạn sẽ học một khái niệm, quan sát một khuôn mẫu quen thuộc và thực hành một cách đáp lại khác. Sau 7 ngày, mục tiêu không phải là “không còn sợ”. Mà là nhận ra vòng lặp sớm hơn, tạo được khoảng dừng và có thêm khả năng lựa chọn điều phù hợp với mình thay vì tự động quay về điều quen thuộc.
            </p>
          </motion.header>

          <motion.div
            className="cur-divider"
            initial={{ opacity: 0, scaleX: .3 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: .25 }}
            aria-hidden="true"
          >
            <span>✦</span>
          </motion.div>

          <div className="cur-path-wrap">
            <svg className="cur-road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="curRoadGold" x1="0" y1="0" x2="1" y2=".3">
                  <stop offset="0%" stopColor="#F5C560" stopOpacity=".05" />
                  <stop offset="52%" stopColor="#FFE08A" stopOpacity=".9" />
                  <stop offset="100%" stopColor="#F5C560" stopOpacity=".1" />
                </linearGradient>
              </defs>
              <path d="M1 95 H14 L16 82 H28 L30 69 H42 L44 56 H56 L58 43 H70 L72 30 H84 L86 17 H99" />
            </svg>
            <motion.ol
              className="cur-grid"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: .18 }}
              aria-label="Lộ trình 7 ngày của Beyond Fear"
            >
              {cards.map((day, index) => <DayCard key={day.day} {...day} index={index} />)}
            </motion.ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

