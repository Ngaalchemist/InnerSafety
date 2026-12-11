import { motion, MotionConfig, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Award, CalendarDays, Layers, Lightbulb, Mountain, Search, Split, Users } from "lucide-react";
import ngaPortrait from "@assets/nga-portrait.png";
import ngaEvent from "@assets/nga-event.jpg";

const FONT_ID = "font-beyond-fear-instructor";
function useInstructorFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const STEPS = [
  { icon: Search, title: "Nhận biết", desc: "Nhìn rõ phản ứng quen thuộc" },
  { icon: Lightbulb, title: "Thấu hiểu", desc: "Hiểu điều nó đang cố bảo vệ" },
  { icon: Layers, title: "Trở về gốc rễ", desc: "Nhìn lại niềm tin và trải nghiệm đã hình thành" },
  { icon: Split, title: "Lựa chọn lại", desc: "Tạo một cách đáp lại khác" },
  { icon: Mountain, title: "Bước tới", desc: "Biến lựa chọn thành hành động cụ thể" },
];

const css = `
  .instructor-section {
    position: relative; overflow: hidden; isolation: isolate; color: #F5EFE7;
    padding: clamp(56px, 7vw, 108px) 0; background: transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .instructor-section, .instructor-section * { box-sizing: border-box; }
  .ins-shell { width: min(100% - clamp(36px, 10vw, 176px), 1260px); margin-inline: auto; position: relative; z-index: 1; }
  .ins-ambient {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(ellipse 42% 36% at 22% 8%, rgba(125,65,126,.18), transparent 74%),
      radial-gradient(ellipse 40% 35% at 84% 25%, rgba(221,146,65,.13), transparent 76%);
  }
  .ins-eyebrow {
    display: flex; align-items: center; justify-content: center; gap: 14px; text-align: center;
    color: #F5C560; font-size: 12px; font-weight: 700; letter-spacing: .24em; text-transform: uppercase;
  }
  .ins-eyebrow::before, .ins-eyebrow::after {
    content: ""; width: clamp(35px, 7vw, 110px); height: 1px; flex: none;
    background: linear-gradient(90deg, transparent, rgba(245,197,96,.85));
  }
  .ins-eyebrow::after { transform: scaleX(-1); }

  /* HERO */
  .ins-hero {
    display: grid; grid-template-columns: minmax(260px,.8fr) minmax(0,1.2fr);
    gap: clamp(30px, 5vw, 70px); align-items: center; margin-top: 30px;
    padding: clamp(22px, 4vw, 48px); position: relative;
    border: 1px solid rgba(245,197,96,.24); border-radius: 30px;
    background: linear-gradient(115deg, rgba(23,15,28,.84), rgba(25,17,29,.56) 55%, rgba(31,20,29,.72));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.13), 0 24px 80px rgba(0,0,0,.2);
  }
  .ins-portrait-col { position: relative; max-width: 400px; width: 100%; margin-inline: auto; }
  .ins-portrait-frame {
    position: relative; overflow: hidden; aspect-ratio: 4 / 5; border-radius: 24px;
    border: 1px solid rgba(245,197,96,.55); box-shadow: 0 18px 54px rgba(0,0,0,.44), 0 0 28px rgba(245,197,96,.12);
  }
  .ins-portrait { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center 22%; filter: saturate(.92); }
  .ins-portrait-frame::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, transparent 60%, rgba(12,8,17,.55));
  }
  .ins-bio { text-align: center; }
  .ins-name {
    margin: 0; font-family: 'Source Serif 4', Georgia, serif; font-weight: 600;
    font-size: clamp(38px, 5vw, 68px); line-height: 1; letter-spacing: .05em;
    background: linear-gradient(180deg, #FFE3A0, #E2A94A 80%); -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .ins-founder { margin: 16px 0 0; color: #F6EAD8; font: 400 clamp(18px, 1.8vw, 24px)/1.3 'Source Serif 4', Georgia, serif; }
  .ins-credential {
    margin: 10px 0 0; display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    color: #F0D9A8; font-size: clamp(13px, 1.1vw, 16px); font-weight: 500;
  }
  .ins-stats {
    display: grid; grid-template-columns: 1fr 1fr; margin-top: 26px; padding: 6px;
    border: 1px solid rgba(245,197,96,.3); border-radius: 18px; background: rgba(245,197,96,.045);
  }
  .ins-stat { display: flex; align-items: center; gap: 14px; padding: 14px 18px; text-align: left; }
  .ins-stat + .ins-stat { border-left: 1px solid rgba(245,197,96,.28); }
  .ins-stat svg { flex: none; color: #F5C560; }
  .ins-stat-number { display: block; color: #F5C560; font: 600 clamp(26px, 2.6vw, 34px)/1.05 'Source Serif 4', Georgia, serif; }
  .ins-stat-copy { display: block; margin-top: 3px; color: rgba(255,255,255,.84); font-size: 13px; line-height: 1.4; }

  /* WHY */
  .ins-why {
    display: grid; grid-template-columns: minmax(240px,.7fr) minmax(0,1.3fr);
    gap: clamp(26px, 5vw, 70px); margin: clamp(48px, 7vw, 88px) 0 0; align-items: start;
  }
  .ins-why-title {
    position: sticky; top: 90px; margin: 0; padding-bottom: 18px;
    color: #F6E3BD; font: 500 clamp(32px, 3.8vw, 52px)/1.12 'Source Serif 4', Georgia, serif;
    border-bottom: 1px solid rgba(245,197,96,.45);
  }
  .ins-why-title sup { font-size: .4em; vertical-align: super; }
  .ins-why-body { border-left: 1px solid rgba(245,197,96,.28); padding-left: clamp(20px, 3.5vw, 44px); }
  .ins-why-body p { margin: 0; color: rgba(255,255,255,.84); font-size: clamp(15px, 1.12vw, 17px); line-height: 1.8; }
  .ins-why-body p + p { margin-top: 16px; }
  .ins-why-body strong { color: #F6D88F; font-weight: 600; }
  .ins-insight {
    margin: 22px 0; padding: 18px 20px; border-left: 2px solid #F5C560;
    background: linear-gradient(90deg, rgba(245,197,96,.1), transparent 88%);
  }
  .ins-insight .lead { color: #F6DA9B; font: italic 500 clamp(19px, 1.8vw, 25px)/1.45 'Source Serif 4', Georgia, serif; }
  .ins-insight p + p { margin-top: 8px; }

  /* METHOD */
  .ins-method { margin: clamp(48px, 7vw, 84px) 0; }
  .ins-method-head { display: flex; align-items: center; gap: 22px; margin-bottom: 26px; }
  .ins-method-head::before, .ins-method-head::after {
    content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(245,197,96,.6));
  }
  .ins-method-head::after { transform: scaleX(-1); }
  .ins-pill {
    padding: 10px 34px; color: #2A1A0E; font: 600 clamp(20px, 2.2vw, 30px)/1.2 'Source Serif 4', Georgia, serif;
    background: linear-gradient(180deg, #F8D78A, #D9A24A); border-radius: 8px;
    clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%);
    padding-inline: 44px; text-align: center;
  }
  .ins-pill sup { font-size: .5em; }
  .ins-steps { display: flex; align-items: stretch; gap: 8px; }
  .ins-step-wrap { display: contents; }
  .ins-step {
    flex: 1 1 0; min-width: 0; padding: 20px 14px; text-align: center; border-radius: 18px;
    border: 1px solid rgba(245,197,96,.34); background: linear-gradient(155deg, rgba(48,30,40,.85), rgba(20,13,24,.92));
    box-shadow: inset 0 1px 0 rgba(255,231,174,.1); transition: transform .35s ease, border-color .35s ease;
  }
  .ins-step:hover { transform: translateY(-6px); border-color: rgba(255,214,123,.85); }
  .ins-step svg { color: #F5C560; margin-bottom: 8px; }
  .ins-step h4 { margin: 0 0 6px; color: #F5C560; font: 600 18px/1.2 'Source Serif 4', Georgia, serif; }
  .ins-step p { margin: 0; color: rgba(255,255,255,.78); font-size: 13px; line-height: 1.45; }
  .ins-arrow { flex: none; align-self: center; color: #F5C560; font-size: 18px; }

  /* BELIEF */
  .ins-belief-box {
    padding: clamp(26px, 4.5vw, 56px); border-radius: 28px; border: 1px solid rgba(245,197,96,.34);
    background: radial-gradient(ellipse at 50% 0%, rgba(245,197,96,.14), transparent 75%), rgba(18,13,23,.83);
    box-shadow: 0 0 50px rgba(245,197,96,.06); text-align: center;
  }
  .ins-event { display: grid; grid-template-columns: minmax(0,1.05fr) minmax(0,1fr); gap: clamp(22px, 4vw, 52px); align-items: center; text-align: left; }
  .ins-event-photo {
    margin: 0; position: relative; overflow: hidden; aspect-ratio: 16 / 11; border-radius: 20px;
    border: 1px solid rgba(245,197,96,.55); box-shadow: 0 18px 54px rgba(0,0,0,.44), 0 0 28px rgba(245,197,96,.12);
  }
  .ins-event-photo img { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center 45%; }
  .ins-event-photo::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent 65%, rgba(12,8,17,.45)); }
  .ins-event .ins-belief-lead, .ins-event .ins-belief-copy { margin-left: 0; margin-right: 0; }
  .ins-kicker { color: #E9BD62; font-size: 11px; letter-spacing: .24em; font-weight: 700; text-transform: uppercase; }
  .ins-belief-lead { margin: 14px auto 0; max-width: 840px; color: #F6DA9B; font: italic 500 clamp(22px, 2.6vw, 36px)/1.35 'Source Serif 4', Georgia, serif; }
  .ins-belief-copy { margin: 16px auto 0; max-width: 820px; color: rgba(255,255,255,.82); font-size: clamp(14px, 1.1vw, 17px); line-height: 1.78; }
  .ins-belief-copy.strong { color: #F6D88F; font-weight: 600; margin-top: 10px; }
  .ins-closing { margin: 28px auto 0; max-width: 840px; color: #F5D282; font: italic 600 clamp(20px, 2.2vw, 30px)/1.42 'Source Serif 4', Georgia, serif; }
  .ins-closing span { display: block; color: #FFF0CE; }
  .ins-rule { width: min(58%, 480px); height: 1px; margin: 26px auto 0; background: linear-gradient(90deg, transparent, #F5C560, transparent); box-shadow: 0 0 14px rgba(245,197,96,.5); }
  .ins-bottom-stats { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 0; margin-top: 26px; }
  .ins-bottom-stats .ins-stat + .ins-stat { border-left: 1px solid rgba(245,197,96,.28); }
  .ins-bottom-stats .ins-stat { padding: 8px 26px; }
  .ins-cred-text { color: #F6EAD8; font-size: 13px; line-height: 1.4; }
  .ins-cred-text b { display: block; font-weight: 700; }

  @media (max-width: 900px) {
    .ins-shell { width: min(100% - 40px, 720px); }
    .ins-hero { grid-template-columns: minmax(200px,.7fr) minmax(0,1fr); gap: 26px; padding: 24px; }
    .ins-why { grid-template-columns: 1fr; }
    .ins-event { grid-template-columns: 1fr; }
    .ins-why-title { position: static; }
    .ins-steps { flex-direction: column; }
    .ins-arrow { transform: rotate(90deg); }
  }
  @media (max-width: 600px) {
    .instructor-section { padding: 48px 0; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-eyebrow { gap: 9px; font-size: 10px; letter-spacing: .16em; }
    .ins-hero { grid-template-columns: 1fr; padding: 17px; border-radius: 23px; }
    .ins-portrait-col { width: min(100%, 300px); }
    .ins-stats { grid-template-columns: 1fr; }
    .ins-stat + .ins-stat { border-left: 0; border-top: 1px solid rgba(245,197,96,.28); }
    .ins-why-body { padding-left: 16px; }
    .ins-method-head::before, .ins-method-head::after { display: none; }
    .ins-method-head { justify-content: center; }
    .ins-bottom-stats { flex-direction: column; align-items: stretch; }
    .ins-bottom-stats .ins-stat + .ins-stat { border-left: 0; border-top: 1px solid rgba(245,197,96,.28); }
    .ins-belief-box { padding: 26px 18px; border-radius: 22px; }
    .ins-event { grid-template-columns: 1fr; }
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
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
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
          <motion.div
            className="ins-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Người đồng hành cùng bạn
          </motion.div>

          {/* HERO */}
          <div className="ins-hero">
            <motion.div
              className="ins-portrait-col"
              initial={{ opacity: 0, x: -32, scale: 0.97 }}
              animate={heroInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="ins-portrait-frame">
                <img src={ngaPortrait} alt="Nga Alchemist, người sáng lập Inner Safety Method" className="ins-portrait" />
              </div>
            </motion.div>

            <motion.div
              className="ins-bio"
              initial={{ opacity: 0, x: 34 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="ins-name">NGA ALCHEMIST</h1>
              <p className="ins-founder">Founder of Inner Safety Method™</p>
              <p className="ins-credential">
                <Award size={20} color="#F5C560" aria-hidden="true" />
                Certified Hypnotherapist (CTAA Accredited)
              </p>

              <div className="ins-stats">
                <div className="ins-stat">
                  <Users size={34} aria-hidden="true" />
                  <div>
                    <span className="ins-stat-number">500+</span>
                    <span className="ins-stat-copy">khách hàng &amp; học viên<br />đã đồng hành</span>
                  </div>
                </div>
                <div className="ins-stat">
                  <CalendarDays size={34} aria-hidden="true" />
                  <div>
                    <span className="ins-stat-number">4+ năm</span>
                    <span className="ins-stat-copy">thực hành &amp;<br />đồng hành 1:1</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* WHY */}
          <div className="ins-why">
            <Reveal>
              <h2 className="ins-why-title">
                Vì sao tôi tạo ra Beyond Fear<sup>™</sup>?
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="ins-why-body">
              <p>
                Tôi từng là một người hiểu rất nhiều về bản thân, nhưng vẫn liên tục quay lại những lựa chọn quen thuộc.
              </p>
              <p>
                Tôi từng trì hoãn. Tự nghi ngờ. Né tránh việc xuất hiện. Suy nghĩ rất nhiều nhưng vẫn không bước tới.
              </p>
              <p>
                Sau những biến cố lớn trong cuộc sống — từ đổ vỡ gia đình, phá sản, nợ nần đến việc phải bắt đầu lại — tôi nhận ra một điều:
              </p>
              <div className="ins-insight">
                <p className="lead">Hiểu vấn đề chưa chắc đã làm thay đổi cách chúng ta lựa chọn.</p>
                <p>
                  Điều thực sự cần nhìn vào là những khuôn mẫu nằm phía dưới: điều gì khiến mình phản ứng như vậy, niềm tin nào đang dẫn đường, và vì sao mình cứ quay lại điều quen thuộc.
                </p>
              </div>
              <p>
                Đó là nền tảng tôi phát triển thành <strong>Inner Safety Method™</strong>:
              </p>
            </Reveal>
          </div>

          {/* METHOD */}
          <Reveal className="ins-method">
            <div className="ins-method-head">
              <div className="ins-pill">
                Inner Safety Method<sup>™</sup>
              </div>
            </div>
            <div className="ins-steps">
              {STEPS.map(({ icon: Icon, title, desc }, i) => (
                <div className="ins-step-wrap" key={title}>
                  <motion.article
                    className="ins-step"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                  >
                    <Icon size={30} aria-hidden="true" />
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </motion.article>
                  {i < STEPS.length - 1 && <span className="ins-arrow" aria-hidden="true">→</span>}
                </div>
              ))}
            </div>
          </Reveal>

          <div className="ins-why" style={{ marginTop: 0 }}>
            <div />
            <Reveal className="ins-why-body">
              <p>
                <strong>Beyond Fear™</strong> là cách tôi cô đọng tiến trình đó thành một hành trình 7 ngày.
              </p>
              <p>Không phải để giúp bạn trở thành một con người khác.</p>
              <p>
                Mà để giúp bạn nhìn rõ hơn điều gì đang cầm lái — và từng bước lấy lại quyền lựa chọn của mình.
              </p>
            </Reveal>
          </div>

          {/* BELIEF */}
          <Reveal className="ins-belief-box" delay={0.05}>
            <div className="ins-event">
              <figure className="ins-event-photo">
                <img src={ngaEvent} alt="Nga Alchemist chia sẻ trực tiếp với học viên tại một buổi talk" loading="lazy" />
              </figure>
              <div>
                <p className="ins-kicker" style={{ marginTop: 0 }}>Điều tôi tin</p>
                <p className="ins-belief-lead">Bạn không cần thêm một phiên bản hoàn hảo hơn của mình.</p>
                <p className="ins-belief-copy">
                  Bạn cần hiểu rõ hơn những khuôn mẫu mình đang lặp lại, vì sao chúng xuất hiện, và mình muốn lựa chọn điều gì khác từ đây.
                </p>
                <p className="ins-belief-copy strong">Đó là cách tôi đồng hành.</p>
              </div>
            </div>

            <div className="ins-rule" aria-hidden="true" />

            <p className="ins-closing">
              “Nỗi sợ có thể vẫn xuất hiện.
              <span>Nhưng bạn không cần để nó tự động quyết định thay mình.”</span>
            </p>

            <div className="ins-bottom-stats">
              <div className="ins-stat">
                <Users size={32} aria-hidden="true" />
                <div>
                  <span className="ins-stat-number">500+</span>
                  <span className="ins-stat-copy">Khách hàng &amp; học viên đã đồng hành</span>
                </div>
              </div>
              <div className="ins-stat">
                <CalendarDays size={32} aria-hidden="true" />
                <div>
                  <span className="ins-stat-number">4+ năm</span>
                  <span className="ins-stat-copy">Thực hành &amp; đồng hành 1:1</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
