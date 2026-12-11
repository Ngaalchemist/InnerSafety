import { motion, MotionConfig, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import ngaPortrait from "@assets/nga-portrait.png";

const FONT_ID = "font-beyond-fear-instructor";
function useInstructorFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GOLD = "#F5C560";
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .8, ease: [0.22, 1, 0.36, 1] } },
};

const css = `
  .instructor-section {
    --instructor-gold: #F5C560;
    position: relative; overflow: hidden; isolation: isolate; color: #F5EFE7;
    padding: clamp(56px, 7vw, 108px) 0; background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .instructor-section, .instructor-section * { box-sizing: border-box; }
  .instructor-section .ins-serif { font-family: 'Source Serif 4', Georgia, serif !important; }
  .ins-shell { width: min(100% - clamp(36px, 10vw, 176px), 1460px); margin-inline: auto; position: relative; z-index: 1; }
  .ins-ambient {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(ellipse 42% 36% at 22% 8%, rgba(125,65,126,.18), transparent 74%),
      radial-gradient(ellipse 40% 35% at 84% 25%, rgba(221,146,65,.13), transparent 76%);
  }
  .ins-ambient::after {
    content: ""; position: absolute; inset: 0;
    background-image: radial-gradient(1px 1px at 12% 17%, rgba(255,220,150,.42) 90%, transparent),
      radial-gradient(1px 1px at 83% 8%, rgba(255,220,150,.3) 90%, transparent),
      radial-gradient(1px 1px at 70% 56%, rgba(255,220,150,.25) 90%, transparent);
    opacity: .55;
  }
  .ins-eyebrow {
    display: flex; align-items: center; justify-content: center; gap: 14px;
    color: var(--instructor-gold); font-size: 12px; font-weight: 700;
    letter-spacing: .24em; text-transform: uppercase;
  }
  .ins-eyebrow::before, .ins-eyebrow::after {
    content: ""; width: clamp(35px, 7vw, 110px); height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.85));
  }
  .ins-eyebrow::after { transform: scaleX(-1); }
  .ins-hero {
    display: grid; grid-template-columns: minmax(280px,.85fr) minmax(0,1.25fr);
    gap: clamp(34px, 6vw, 90px); align-items: center; margin: 28px auto 0;
    padding: clamp(22px, 4vw, 54px); max-width: 1380px; position: relative;
    border: 1px solid rgba(245,197,96,.24); border-radius: 30px;
    background: linear-gradient(115deg, rgba(23,15,28,.84), rgba(25,17,29,.56) 55%, rgba(31,20,29,.72));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.13), 0 24px 80px rgba(0,0,0,.2);
  }
  .ins-portrait-col { position: relative; max-width: 420px; width: 100%; margin-inline: auto; }
  .ins-portrait-frame {
    position: relative; overflow: hidden; aspect-ratio: 4 / 5; border-radius: 24px;
    border: 1px solid rgba(245,197,96,.55); box-shadow: 0 18px 54px rgba(0,0,0,.44), 0 0 28px rgba(245,197,96,.12);
  }
  .ins-portrait {
    width: 100%; height: 100%; display: block; object-fit: cover; object-position: center 22%;
    filter: saturate(.9); transform: scale(1.02);
  }
  .ins-portrait-frame::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, transparent 55%, rgba(12,8,17,.7));
  }
  .ins-logo-lockup {
    position: absolute; left: 50%; bottom: 18px; z-index: 2; transform: translateX(-50%);
    display: flex; align-items: center; gap: 10px; padding: 8px 14px;
    color: #FFE6AE; border: 1px solid rgba(245,197,96,.55); border-radius: 999px;
    background: rgba(12,8,17,.78); backdrop-filter: blur(10px); white-space: nowrap;
    box-shadow: 0 0 20px rgba(245,197,96,.14);
  }
  .ins-logo-lockup span { font-size: 11px; font-weight: 700; letter-spacing: .19em; }
  .ins-alchemy-mark { width: 27px; height: 27px; flex: none; filter: drop-shadow(0 0 5px rgba(245,197,96,.65)); }
  .ins-name {
    margin: 0; color: #F6EAD8; font-family: 'Source Serif 4', Georgia, serif;
    font-size: clamp(38px, 5vw, 70px); line-height: .98; letter-spacing: .04em;
  }
  .ins-credential { margin: 16px 0 0; color: #E8BD65; font-size: clamp(13px, 1.12vw, 17px); line-height: 1.55; font-weight: 500; }
  .ins-stats { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 25px; }
  .ins-stat {
    flex: 1 1 200px; display: flex; align-items: center; gap: 12px; padding: 13px 16px;
    border-radius: 14px; border: 1px solid rgba(245,197,96,.27); background: rgba(245,197,96,.055);
  }
  .ins-stat-number { display: block; color: #F5C560; font: 600 30px/1 'Source Serif 4', Georgia, serif; }
  .ins-stat-copy { display: block; color: rgba(255,255,255,.82); font-size: 12px; line-height: 1.35; }
  .ins-hero-quote {
    margin: 25px 0 0; max-width: 780px; padding-left: 18px; border-left: 2px solid #E7B956;
    color: #F7EBDD; font-size: clamp(20px, 2vw, 29px); line-height: 1.45;
    font-style: italic; text-wrap: balance;
  }
  .ins-hero-quote strong { color: #FFD477; font-weight: 600; }
  .ins-scroll-cue { margin-top: 20px; color: rgba(245,197,96,.75); display: inline-flex; gap: 8px; align-items: center; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; }
  .ins-scroll-cue svg { animation: ins-bob 1.8s ease-in-out infinite; }

  .ins-intro {
    max-width: 1000px; margin: clamp(54px, 8vw, 100px) auto;
    text-align: center; padding: 0 clamp(10px, 3vw, 40px);
  }
  .ins-section-kicker { color: #E9BD62; font-size: 11px; letter-spacing: .24em; font-weight: 700; text-transform: uppercase; }
  .ins-heading {
    margin: 12px auto 18px; color: #F6EADB; font: 600 clamp(28px, 3vw, 43px)/1.18 'Source Serif 4', Georgia, serif;
    text-wrap: balance;
  }
  .ins-copy { margin: 0 auto; max-width: 900px; color: rgba(255,255,255,.8); font-size: clamp(15px, 1.15vw, 18px); line-height: 1.78; }
  .ins-copy + .ins-copy { margin-top: 13px; }
  .ins-copy strong { color: #F6D88F; font-weight: 600; }
  .ins-story {
    position: relative; display: grid; grid-template-columns: 90px minmax(0,1fr);
    gap: clamp(18px, 3vw, 42px); max-width: 1120px; margin: 0 auto;
  }
  .ins-rail { position: relative; display: flex; justify-content: center; }
  .ins-rail::before {
    content: ""; position: absolute; top: 0; bottom: -10px; width: 1px;
    background: linear-gradient(180deg, rgba(245,197,96,.8), rgba(245,197,96,.12));
  }
  .ins-rail-number {
    position: sticky; top: 35vh; z-index: 2; width: 54px; height: 54px; display: grid; place-items: center;
    color: #F5C560; border: 1px solid rgba(245,197,96,.7); border-radius: 50%;
    background: #130d1a; box-shadow: 0 0 22px rgba(245,197,96,.16);
    font: 600 16px 'Source Serif 4', Georgia, serif;
  }
  .ins-chapters { display: grid; gap: 22px; }
  .ins-chapter {
    padding: clamp(22px, 3.2vw, 42px); border-radius: 22px;
    border: 1px solid rgba(245,197,96,.2);
    background: linear-gradient(135deg, rgba(28,19,32,.82), rgba(18,13,23,.75));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.08), 0 14px 45px rgba(0,0,0,.14);
  }
  .ins-chapter h3 {
    margin: 0 0 16px; color: #F4D288; font: 600 clamp(22px, 2.3vw, 32px)/1.22 'Source Serif 4', Georgia, serif;
    text-wrap: balance;
  }
  .ins-chapter p { margin: 0; color: rgba(255,255,255,.81); font-size: clamp(14px, 1.05vw, 16px); line-height: 1.78; }
  .ins-chapter p + p { margin-top: 13px; }
  .ins-crisis-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin: 20px 0; }
  .ins-belief {
    display: grid; place-items: center; min-height: 66px; padding: 12px 10px; text-align: center;
    color: #F7EBDD; font-family: 'Source Serif 4', Georgia, serif; font-style: italic;
    border: 1px solid rgba(232,174,96,.28); border-radius: 13px; background: rgba(232,174,96,.06);
  }
  .ins-turning-point {
    margin: 20px 0; padding: 18px 20px; border-left: 2px solid #F5C560;
    color: #F6DA9B; font: italic 500 clamp(18px, 1.7vw, 24px)/1.5 'Source Serif 4', Georgia, serif;
    background: linear-gradient(90deg, rgba(245,197,96,.1), transparent 86%);
  }
  .ins-inner-safety {
    margin-top: 28px; padding: clamp(24px, 4vw, 48px); text-align: center;
    position: relative; overflow: hidden; border: 1px solid rgba(245,197,96,.42); border-radius: 24px;
    background: radial-gradient(ellipse at 50% 0%, rgba(245,197,96,.12), transparent 70%), rgba(17,12,22,.75);
  }
  .ins-inner-safety h3 { margin: 0 0 8px; color: #F5C560; font: 600 clamp(32px, 4.4vw, 58px)/1 'Source Serif 4', Georgia, serif; letter-spacing: .1em; }
  .ins-inner-safety > p { margin: 0 auto 22px; color: rgba(255,255,255,.8); font-size: 14px; }
  .ins-affirmations { display: grid; grid-template-columns: repeat(2,1fr); gap: 10px; max-width: 760px; margin: 0 auto; }
  .ins-affirmation {
    padding: 13px 16px; color: #F7EBDC; border: 1px solid rgba(245,197,96,.23); border-radius: 12px;
    background: rgba(245,197,96,.045); font-size: 14px; line-height: 1.5;
  }
  .ins-method { max-width: 1120px; margin: clamp(68px, 9vw, 112px) auto; }
  .ins-method-head { text-align: center; margin-bottom: 28px; }
  .ins-method-head h3 { margin: 10px 0 0; color: #F6EADB; font: 600 clamp(28px, 3vw, 42px)/1.2 'Source Serif 4', Georgia, serif; }
  .ins-steps { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 12px; position: relative; }
  .ins-step {
    position: relative; padding: 24px 16px; min-height: 156px; border-radius: 17px;
    border: 1px solid rgba(245,197,96,.28); background: linear-gradient(155deg, rgba(38,25,38,.82), rgba(16,12,21,.9));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.08); transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
  }
  .ins-step:hover { transform: translateY(-7px); border-color: rgba(255,214,123,.82); box-shadow: 0 14px 30px rgba(236,172,84,.13); }
  .ins-step-num { display: block; color: #E5B957; font: 600 25px 'Source Serif 4', Georgia, serif; }
  .ins-step h4 { margin: 12px 0 6px; color: #F6EADB; font-size: 12px; letter-spacing: .1em; }
  .ins-step p { margin: 0; color: rgba(255,255,255,.72); font-size: 13px; line-height: 1.5; }
  .ins-conclusion {
    max-width: 1120px; margin: 0 auto; padding: clamp(28px, 5vw, 60px);
    text-align: center; border-radius: 28px; border: 1px solid rgba(245,197,96,.34);
    background: radial-gradient(ellipse at 50% 0%, rgba(245,197,96,.14), transparent 75%), rgba(18,13,23,.83);
    box-shadow: 0 0 50px rgba(245,197,96,.06);
  }
  .ins-conclusion h3 { margin: 0 0 15px; color: #F4D288; font: 600 clamp(25px, 3vw, 40px)/1.2 'Source Serif 4', Georgia, serif; }
  .ins-conclusion p { max-width: 850px; margin: 0 auto; color: rgba(255,255,255,.83); font-size: clamp(14px, 1.1vw, 17px); line-height: 1.76; }
  .ins-conclusion p + p { margin-top: 14px; }
  .ins-conclusion-quote { display: block; margin-top: 24px !important; color: #F5D282 !important; font: italic 600 clamp(20px, 2.2vw, 31px)/1.42 'Source Serif 4', Georgia, serif !important; }
  .ins-conclusion-quote span { display: block; color: #FFF0CE; }
  .ins-bottom-rule { width: min(58%, 480px); height: 1px; margin: 24px auto 0; background: linear-gradient(90deg, transparent, #F5C560, transparent); box-shadow: 0 0 14px rgba(245,197,96,.5); }

  @keyframes ins-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
  @media (max-width: 900px) {
    .ins-shell { width: min(100% - 40px, 720px); }
    .ins-hero { grid-template-columns: minmax(210px,.75fr) minmax(0,1fr); gap: 28px; padding: 26px; }
    .ins-hero-quote { font-size: 21px; }
    .ins-story { grid-template-columns: 54px minmax(0,1fr); gap: 16px; }
    .ins-rail-number { width: 42px; height: 42px; font-size: 14px; }
    .ins-steps { grid-template-columns: repeat(2,minmax(0,1fr)); }
    .ins-step:last-child { grid-column: 1 / -1; }
  }
  @media (max-width: 600px) {
    .instructor-section { padding: 48px 0; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-eyebrow { gap: 9px; font-size: 10px; letter-spacing: .16em; }
    .ins-hero { grid-template-columns: 1fr; gap: 24px; padding: 17px; border-radius: 23px; }
    .ins-portrait-col { width: min(100%, 300px); }
    .ins-portrait-frame { aspect-ratio: 4 / 4.5; border-radius: 19px; }
    .ins-bio { text-align: center; }
    .ins-credential { font-size: 13px; }
    .ins-stats { justify-content: center; }
    .ins-stat { flex: 1 1 100%; text-align: left; }
    .ins-hero-quote { text-align: left; font-size: 20px; }
    .ins-scroll-cue { justify-content: center; }
    .ins-intro { margin: 52px auto; padding: 0 4px; }
    .ins-story { grid-template-columns: 34px minmax(0,1fr); gap: 10px; }
    .ins-rail-number { width: 30px; height: 30px; font-size: 11px; }
    .ins-chapters { gap: 14px; }
    .ins-chapter { padding: 20px 17px; border-radius: 17px; }
    .ins-chapter h3 { font-size: 23px; }
    .ins-chapter p { font-size: 14px; line-height: 1.72; }
    .ins-crisis-grid { grid-template-columns: 1fr; gap: 7px; }
    .ins-belief { min-height: 0; }
    .ins-affirmations { grid-template-columns: 1fr; }
    .ins-method { margin: 58px auto; }
    .ins-steps { grid-template-columns: 1fr; gap: 9px; }
    .ins-step, .ins-step:last-child { grid-column: auto; min-height: 0; padding: 17px; }
    .ins-step h4 { margin: 5px 0; }
    .ins-conclusion { padding: 26px 19px; border-radius: 22px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .instructor-section *, .instructor-section *::before, .instructor-section *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
  }
`;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: .18 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function AlchemistMark() {
  return (
    <svg className="ins-alchemy-mark" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="43" stroke="currentColor" strokeWidth="2.6" />
      <path d="M50 13 11 76h78L50 13Z" stroke="currentColor" strokeWidth="2.6" />
      <path d="M27 51h46M33 76V38h34v38" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="56" r="12" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function InstructorSection() {
  useInstructorFonts();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-100px" });

  return (
    <MotionConfig reducedMotion="user">
      <section id="instructor" ref={heroRef} className="instructor-section">
        <style>{css}</style>
        <div className="ins-ambient" aria-hidden="true" />
        <div className="ins-shell">
          <motion.div className="ins-eyebrow" initial={{ opacity: 0, y: 12 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }}>
            Người đồng hành cùng bạn
          </motion.div>

          <div className="ins-hero">
            <motion.div className="ins-portrait-col" initial={{ opacity: 0, x: -32, scale: .97 }} animate={heroInView ? { opacity: 1, x: 0, scale: 1 } : {}} transition={{ duration: .9, delay: .12, ease: [0.22, 1, 0.36, 1] }}>
              <div className="ins-portrait-frame">
                <motion.img
                  src={ngaPortrait}
                  alt="Nga Alchemist, người sáng lập Inner Safety Method"
                  className="ins-portrait"
                  animate={heroInView ? { scale: [1.02, 1.055, 1.02] } : {}}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="ins-logo-lockup"><AlchemistMark /><span>NGA ALCHEMIST</span></div>
              </div>
            </motion.div>

            <motion.div className="ins-bio" initial={{ opacity: 0, x: 34 }} animate={heroInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: .9, delay: .25, ease: [0.22, 1, 0.36, 1] }}>
              <p className="ins-section-kicker">Người sáng lập Inner Safety Method™</p>
              <h1 className="ins-name">NGA<br />ALCHEMIST</h1>
              <p className="ins-credential">Founder of Inner Safety Method™ <span aria-hidden="true">|</span> Certified Hypnotherapist (CTAA Accredited)</p>

              <div className="ins-stats">
                <motion.div className="ins-stat" whileHover={{ y: -4, borderColor: "rgba(255,218,139,.8)" }}>
                  <span className="ins-stat-number">4+</span>
                  <span className="ins-stat-copy">năm thực hành<br />&amp; đồng hành 1:1</span>
                </motion.div>
                <motion.div className="ins-stat" whileHover={{ y: -4, borderColor: "rgba(255,218,139,.8)" }}>
                  <span className="ins-stat-number">500+</span>
                  <span className="ins-stat-copy">khách hàng &amp; học viên<br />đã đồng hành</span>
                </motion.div>
              </div>

              <blockquote className="ins-hero-quote ins-serif">
                “Tôi không tạo ra Beyond Fear để giúp bạn hết sợ.
                <strong> Tôi tạo ra nó để nỗi sợ không còn tự động quyết định thay bạn.</strong>”
              </blockquote>
              <div className="ins-scroll-cue"><span>Hành trình của tôi</span><ArrowDown size={14} /></div>
            </motion.div>
          </div>

          <Reveal className="ins-intro">
            <p className="ins-section-kicker">Một trải nghiệm rất nhiều người hiểu</p>
            <h2 className="ins-heading">Tôi hiểu cảm giác biết rất rõ mình muốn gì — nhưng vẫn chưa bước tới</h2>
            <p className="ins-copy">
              Bạn vẫn làm việc, hoàn thành trách nhiệm và không ngừng học hỏi. Nhưng trước những lựa chọn quan trọng, bạn lại chần chừ, tự nghi ngờ hoặc quay về điều quen thuộc.
            </p>
            <p className="ins-copy">
              Tôi hiểu cảm giác ấy, bởi tôi đã nhìn thấy những vòng lặp này ở nhiều khách hàng — và từng sống trong chính những vòng lặp của mình.
            </p>
          </Reveal>

          <div className="ins-story">
            <div className="ins-rail" aria-hidden="true"><span className="ins-rail-number">01</span></div>
            <div className="ins-chapters">
              <Reveal>
                <article className="ins-chapter">
                  <p className="ins-section-kicker">2009 · Những niềm tin đầu tiên</p>
                  <h3>Khi những điểm tựa quen thuộc sụp đổ</h3>
                  <p>Năm 2009, bố mẹ tôi ly hôn. Những biến cố và đổ vỡ sau đó khiến tôi dần hình thành những niềm tin về bản thân:</p>
                  <div className="ins-crisis-grid">
                    <motion.div className="ins-belief" whileInView={{ scale: [1, 1.035, 1] }} viewport={{ once: true }}>“Mình không đủ tốt.”</motion.div>
                    <motion.div className="ins-belief" whileInView={{ scale: [1, 1.035, 1] }} viewport={{ once: true }} transition={{ delay: .12 }}>“Mình không đủ giá trị.”</motion.div>
                    <motion.div className="ins-belief" whileInView={{ scale: [1, 1.035, 1] }} viewport={{ once: true }} transition={{ delay: .24 }}>“Sẽ chẳng ai thực sự cần mình.”</motion.div>
                  </div>
                  <p>Tôi chọn cách cố gắng nhiều hơn. Tôi xây dựng một chuỗi Airbnb và tin rằng chỉ cần mình đủ giỏi, đủ mạnh, đủ thành công, mọi thứ rồi sẽ ổn.</p>
                  <p className="ins-turning-point">Cho đến khi Covid-19 xảy ra.</p>
                  <p>Công việc sụp đổ. Tôi phá sản. Nợ nần. Hôn nhân kết thúc.</p>
                  <p>Khi những điểm tựa bên ngoài lần lượt mất đi, tôi buộc phải đối diện với một câu hỏi:</p>
                  <p className="ins-turning-point">Tôi thực sự có thể dựa vào điều gì bên trong mình?</p>
                </article>
              </Reveal>

              <Reveal delay={.08}>
                <article className="ins-chapter">
                  <p className="ins-section-kicker">Một nghịch lý kéo dài</p>
                  <h3>Tôi học rất nhiều — nhưng vẫn chưa thể bước đi</h3>
                  <p>Tôi dành nhiều năm học hỏi, thiền định, khám phá thế giới bên trong và bắt đầu đồng hành cùng những người khác.</p>
                  <p>Thế nhưng, khi đến lúc thực sự bước ra khỏi điều quen thuộc, tôi vẫn trì hoãn, overthinking, né tránh và sợ bị nhìn thấy.</p>
                  <p>Có những giai đoạn tôi đứng yên hàng tháng, dù biết mình có khả năng và biết rất rõ điều mình muốn tạo ra.</p>
                  <p className="ins-turning-point">Tại sao tôi hiểu nhiều đến vậy mà vẫn lặp lại những phản ứng cũ?</p>
                </article>
              </Reveal>
            </div>
          </div>

          <Reveal className="ins-inner-safety">
            <p className="ins-section-kicker">Điều tôi thực sự cần là một nền tảng bên trong</p>
            <p className="ins-copy">
              Tôi dần nhận ra rằng mình không thiếu kiến thức hay quyết tâm. Nhưng điều quen thuộc vẫn dễ dự đoán hơn những gì chưa từng trải nghiệm.
            </p>
            <p className="ins-copy">
              Thay vì tiếp tục ép mình phải mạnh mẽ hơn, tôi cần xây dựng một nền tảng bên trong đủ vững để có thể lựa chọn và bước vào điều mới, ngay cả khi nỗi sợ xuất hiện.
            </p>
            <h3>INNER SAFETY</h3>
            <div className="ins-affirmations">
              {[
                "Tôi an toàn khi là chính mình.",
                "Tôi an toàn khi được nhìn thấy.",
                "Tôi an toàn khi hành động.",
                "Tôi an toàn khi bước ra khỏi điều quen thuộc.",
              ].map((line, i) => (
                <motion.div className="ins-affirmation" key={line} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
                  {line}
                </motion.div>
              ))}
            </div>
            <p className="ins-copy" style={{ marginTop: 22 }}>
              Đó là nền tảng của <strong>Inner Safety Method™</strong> — phương pháp tôi phát triển từ hành trình cá nhân và quá trình đồng hành cùng khách hàng.
            </p>
          </Reveal>

          <Reveal className="ins-method">
            <div className="ins-method-head">
              <p className="ins-section-kicker">Inner Safety Method™</p>
              <h3>Từ phản ứng tự động đến lựa chọn có ý thức</h3>
            </div>
            <div className="ins-steps">
              {[
                ["01", "NHẬN BIẾT", "Nhìn thấy phản ứng cũ."],
                ["02", "THẤU HIỂU", "Hiểu điều nó đang cố bảo vệ."],
                ["03", "TRỞ VỀ GỐC RỄ", "Nhận diện niềm tin và khuôn mẫu phía sau."],
                ["04", "LỰA CHỌN LẠI", "Tạo một cách đáp lại khác."],
                ["05", "BƯỚC TỚI", "Biến lựa chọn thành hành động."],
              ].map(([number, title, desc], i) => (
                <motion.article className="ins-step" key={number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, delay: i * .1 }}>
                  <span className="ins-step-num">{number}</span>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </motion.article>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <article className="ins-chapter" style={{ maxWidth: 1120, margin: "0 auto 28px" }}>
              <p className="ins-section-kicker">Từ hành trình cá nhân đến phương pháp</p>
              <h3>Đó là lý do Beyond Fear™ ra đời</h3>
              <p>Từ hành trình của chính mình và hơn 4 năm đồng hành cùng hàng trăm khách hàng, học viên, tôi nhận ra:</p>
              <p className="ins-turning-point">Hiểu mình là bước đầu tiên. Nhưng khả năng lựa chọn lại mới là nơi sự thay đổi bắt đầu.</p>
              <p>Beyond Fear™ được tạo ra để giúp bạn nhận diện những vòng lặp đang chi phối mình, hiểu điều nằm phía sau chúng và từng bước lấy lại quyền chủ động trong cách mình sống.</p>
              <p>Bạn không cần trở thành một phiên bản hoàn hảo hơn để bắt đầu sống cuộc đời mình mong muốn.</p>
            </article>
          </Reveal>

          <Reveal>
            <div className="ins-conclusion">
              <Sparkles size={24} color={GOLD} aria-hidden="true" />
              <p className="ins-conclusion-quote">
                Nỗi sợ có thể vẫn xuất hiện.
                <span>Nhưng bạn vẫn có thể là người cầm lái.</span>
              </p>
              <div className="ins-bottom-rule" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}

