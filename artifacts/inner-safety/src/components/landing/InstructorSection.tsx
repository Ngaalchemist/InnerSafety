import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Award, CalendarDays, Users } from "lucide-react";
import ngaPortrait from "@assets/nga-portrait.jpg";
import ngaEvent from "@assets/nga-event.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;
const FONT_ID = "font-beyond-fear-instructor";
const STEPS = ["Nhận biết", "Thấu hiểu", "Trở về gốc rễ", "Lựa chọn lại", "Bước tới"];

function useInstructorFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Allura&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500;1,8..60,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

const css = `
  .instructor-section {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    color: #F5EFE7;
    padding: clamp(52px, 7vw, 96px) 0;
    background:
      radial-gradient(ellipse 48% 30% at 8% 8%, rgba(120,67,124,.10), transparent 72%),
      radial-gradient(ellipse 44% 28% at 94% 18%, rgba(214,151,72,.08), transparent 72%),
      transparent;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .instructor-section, .instructor-section * { box-sizing: border-box; }
  .ins-shell { width: min(100% - clamp(28px, 7vw, 110px), 1180px); margin-inline: auto; }

  .ins-rule { height: 1px; background: linear-gradient(90deg, transparent, rgba(239,190,92,.42), transparent); }

  /* AUTHORITY */
  .ins-authority {
    display: grid;
    grid-template-columns: minmax(0, 1.32fr) minmax(280px, .68fr);
    gap: clamp(34px, 5vw, 70px);
    align-items: center;
  }
  .ins-authority-copy { min-width: 0; }
  .ins-eyebrow {
    display: flex; align-items: center; gap: 14px;
    color: #EABD62; font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase;
  }
  .ins-eyebrow::before, .ins-eyebrow::after {
    content: ""; width: 72px; height: 1px; background: rgba(234,189,98,.58);
  }
  .ins-name {
    margin: 16px 0 10px;
    color: #F0C875;
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: clamp(40px, 5.2vw, 68px);
    line-height: 1;
    letter-spacing: .035em;
    font-weight: 500;
  }
  .ins-credentials { display: grid; gap: 8px; margin-top: 22px; }
  .ins-credential { display: flex; align-items: center; gap: 11px; color: #F6E8D3; font-size: clamp(14px, 1.25vw, 17px); }
  .ins-credential svg { color: #EABD62; flex: none; }

  .ins-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin-top: 28px;
    border: 1px solid rgba(234,189,98,.30);
    border-radius: 16px;
    overflow: hidden;
    background: rgba(255,255,255,.018);
  }
  .ins-stat {
    display: flex; align-items: center; gap: 13px;
    padding: clamp(16px, 2vw, 22px);
  }
  .ins-stat + .ins-stat { border-left: 1px solid rgba(234,189,98,.22); }
  .ins-stat svg { color: #EABD62; flex: none; }
  .ins-stat strong { display: block; color: #F1C768; font-size: clamp(26px, 3vw, 34px); line-height: 1; }
  .ins-stat span { display: block; margin-top: 5px; color: rgba(255,255,255,.78); font-size: 12.5px; line-height: 1.45; }

  .ins-origin-note {
    margin: 24px 0 0;
    padding-top: 20px;
    border-top: 1px solid rgba(234,189,98,.25);
    color: #EED9AF;
    font: italic 400 clamp(16px, 1.5vw, 20px)/1.55 'Source Serif 4', Georgia, serif;
    max-width: 760px;
  }

  .ins-portrait-frame {
    position: relative;
    overflow: hidden;
    border-radius: 18px;
    border: 1px solid rgba(234,189,98,.42);
    background: #1A121B;
  }
  .ins-portrait-frame img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 18%; }
  .ins-portrait-frame::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.02), inset 0 -100px 100px rgba(10,7,12,.18);
  }

  /* STORY */
  .ins-story {
    margin-top: clamp(46px, 6vw, 78px);
    padding: clamp(26px, 3.2vw, 38px) 0;
    border-top: 1px solid rgba(234,189,98,.20);
    border-bottom: 1px solid rgba(234,189,98,.20);
  }
  .ins-story-grid {
    display: grid;
    grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
    gap: clamp(30px, 5vw, 70px);
    align-items: start;
  }
  .ins-story-title {
    margin: 0;
    padding-left: 22px;
    border-left: 2px solid #EABD62;
    color: #F0D18F;
    font: italic 600 clamp(26px, 3vw, 38px)/1.32 'Source Serif 4', Georgia, serif;
    text-wrap: balance;
  }
  .ins-story-copy { display: grid; gap: 15px; }
  .ins-story-copy p {
    margin: 0;
    color: rgba(255,255,255,.83);
    font-size: clamp(14px, 1.12vw, 16.5px);
    line-height: 1.78;
  }
  .ins-insight {
    margin-top: 24px;
    padding: 18px 22px;
    border-left: 2px solid rgba(234,189,98,.75);
    background: linear-gradient(90deg, rgba(234,189,98,.09), transparent 75%);
  }
  .ins-insight small { display: block; color: rgba(239,207,147,.80); font-size: 12px; margin-bottom: 6px; }
  .ins-insight strong {
    display: block;
    color: #F1D39B;
    font: italic 500 clamp(18px, 2vw, 25px)/1.45 'Source Serif 4', Georgia, serif;
  }

  /* METHOD */
  .ins-method { margin-top: clamp(48px, 6vw, 78px); text-align: center; }
  .ins-kicker { color: #EABD62; font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; }
  .ins-method h2 {
    margin: 10px 0 0;
    color: #F1D39B;
    font: 600 clamp(28px, 3.2vw, 42px)/1.2 'Source Serif 4', Georgia, serif;
  }
  .ins-method-intro {
    max-width: 880px;
    margin: 18px auto 0;
    color: rgba(255,255,255,.82);
    font-size: clamp(14.5px, 1.12vw, 16.5px);
    line-height: 1.8;
  }
  .ins-method-intro strong { color: #F0CC7D; font-weight: 600; }
  .ins-process {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    margin-top: 28px;
    border: 1px solid rgba(234,189,98,.30);
    border-radius: 14px;
    overflow: hidden;
    background: rgba(255,255,255,.015);
  }
  .ins-step { position: relative; padding: 18px 14px; }
  .ins-step + .ins-step { border-left: 1px solid rgba(234,189,98,.22); }
  .ins-step-num { display: block; color: rgba(234,189,98,.72); font-size: 10px; letter-spacing: .16em; margin-bottom: 7px; }
  .ins-step-label { display: block; color: #F2D596; font: 600 clamp(14px, 1.35vw, 18px)/1.3 'Source Serif 4', Georgia, serif; }
  .ins-method-after { margin: 18px auto 0; max-width: 820px; color: rgba(255,255,255,.78); line-height: 1.75; font-size: 14.5px; }
  .ins-method-after strong { color: #F0CC7D; }

  /* PROOF + PHILOSOPHY */
  .ins-proof {
    display: grid;
    grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
    gap: clamp(30px, 5vw, 70px);
    align-items: center;
    margin-top: clamp(52px, 6.5vw, 86px);
    padding-top: clamp(34px, 4vw, 48px);
    border-top: 1px solid rgba(234,189,98,.20);
  }
  .ins-event-frame { margin: 0; }
  .ins-event-frame img {
    width: 100%; display: block; aspect-ratio: 16 / 10; object-fit: cover; object-position: center 48%;
    border-radius: 14px; border: 1px solid rgba(234,189,98,.45);
  }
  .ins-event-frame figcaption { margin-top: 10px; color: rgba(255,255,255,.54); font-size: 11.5px; text-align: center; }
  .ins-belief { padding-left: 24px; border-left: 2px solid rgba(234,189,98,.68); }
  .ins-belief-kicker { margin: 0 0 10px; color: #EABD62; font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; }
  .ins-belief-lead {
    margin: 0;
    color: #F3D9A6;
    font: italic 600 clamp(24px, 2.8vw, 36px)/1.34 'Source Serif 4', Georgia, serif;
  }
  .ins-closing {
    margin: 22px 0 0; padding-top: 18px; border-top: 1px solid rgba(234,189,98,.24);
    color: rgba(255,239,205,.88);
    font: italic 400 clamp(16px, 1.5vw, 20px)/1.6 'Source Serif 4', Georgia, serif;
  }
  .ins-sign { display: block; margin-top: 18px; color: #F0C875; font: 400 clamp(38px, 4vw, 54px)/1 'Allura', cursive; }
  .ins-tagline { display: block; margin-top: 7px; color: #DFAF50; font-size: 10.5px; font-weight: 700; letter-spacing: .17em; text-transform: uppercase; line-height: 1.7; }

  .instructor-section .ins-name,
  .instructor-section .ins-origin-note,
  .instructor-section .ins-story-title,
  .instructor-section .ins-insight strong,
  .instructor-section .ins-method h2,
  .instructor-section .ins-step-label,
  .instructor-section .ins-belief-lead,
  .instructor-section .ins-closing { font-family: 'Source Serif 4', Georgia, serif !important; }
  .instructor-section .ins-sign { font-family: 'Allura', cursive !important; }

  @media (max-width: 900px) {
    .ins-authority, .ins-story-grid, .ins-proof { grid-template-columns: 1fr; }
    .ins-authority-photo { max-width: 360px; margin-inline: auto; width: 100%; }
    .ins-eyebrow { justify-content: center; }
    .ins-name, .ins-authority-copy { text-align: center; }
    .ins-credentials { justify-items: center; }
    .ins-origin-note { margin-inline: auto; }
    .ins-process { grid-template-columns: 1fr; }
    .ins-step + .ins-step { border-left: 0; border-top: 1px solid rgba(234,189,98,.22); }
    .ins-belief { padding-left: 0; border-left: 0; text-align: center; }
  }

  @media (max-width: 620px) {
    .instructor-section { padding: 38px 0 54px; }
    .ins-shell { width: calc(100% - 28px); }
    .ins-stats { grid-template-columns: 1fr; }
    .ins-stat + .ins-stat { border-left: 0; border-top: 1px solid rgba(234,189,98,.22); }
    .ins-eyebrow::before, .ins-eyebrow::after { width: 34px; }
  }
`;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function InstructorSection() {
  useInstructorFonts();

  return (
    <MotionConfig reducedMotion="user">
      <section id="instructor" className="instructor-section">
        <style>{css}</style>

        <div className="ins-shell">
          {/* 1. Authority */}
          <div className="ins-authority">
            <div className="ins-authority-copy">
              <Reveal>
                <div className="ins-eyebrow">Người đồng hành cùng bạn</div>
                <h2 className="ins-name">NGA ALCHEMIST</h2>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="ins-credentials">
                  <div className="ins-credential">
                    <Award size={22} aria-hidden="true" />
                    <span>Founder of Inner Safety Method™</span>
                  </div>
                  <div className="ins-credential">
                    <Award size={22} aria-hidden="true" />
                    <span>Certified Hypnotherapist (CTAA Accredited)</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="ins-stats">
                  <div className="ins-stat">
                    <Users size={28} aria-hidden="true" />
                    <div>
                      <strong><CountUp to={500} suffix="+" /></strong>
                      <span>khách hàng &amp; học viên<br />đã đồng hành</span>
                    </div>
                  </div>
                  <div className="ins-stat">
                    <CalendarDays size={28} aria-hidden="true" />
                    <div>
                      <strong><CountUp to={4} suffix="+ năm" /></strong>
                      <span>thực hành &amp;<br />đồng hành 1:1</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="ins-origin-note">
                  “Tôi không tạo ra Beyond Fear từ lý thuyết. Nó được hình thành từ hành trình cá nhân và hơn 4 năm đồng hành 1:1.”
                </p>
              </Reveal>
            </div>

            <Reveal className="ins-authority-photo" delay={0.08}>
              <div className="ins-portrait-frame">
                <img src={ngaPortrait} alt="Nga Alchemist - Founder of Inner Safety Method" />
              </div>
            </Reveal>
          </div>

          {/* 2. Personal connection */}
          <section className="ins-story" aria-label="Câu chuyện cá nhân">
            <div className="ins-story-grid">
              <Reveal>
                <h3 className="ins-story-title">
                  Tôi cũng từng biết rất rõ mình muốn gì, nhưng vẫn trì hoãn, tự nghi ngờ và hết lần này đến lần khác quay về những lựa chọn cũ.
                </h3>
              </Reveal>

              <div>
                <div className="ins-story-copy">
                  <Reveal delay={0.04}>
                    <p>
                      Sau những đổ vỡ trong gia đình, phá sản, nợ nần và những lần phải bắt đầu lại, tôi dành nhiều năm để tìm hiểu về bản thân và cách những khuôn mẫu bên trong ảnh hưởng đến lựa chọn của mình.
                    </p>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <p>
                      Nhưng ngay cả khi đã hiểu rất nhiều, tôi vẫn trì hoãn, tự nghi ngờ, né tránh việc xuất hiện và quay lại những lựa chọn mà tôi biết không còn phù hợp.
                    </p>
                  </Reveal>
                </div>

                <Reveal delay={0.1}>
                  <div className="ins-insight">
                    <small>Tôi dần nhận ra:</small>
                    <strong>
                      Khoảng cách giữa điều mình hiểu và cuộc sống mình thực sự sống thường nằm ở những khuôn mẫu mình vẫn đang lặp lại.
                    </strong>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 3. Method */}
          <section className="ins-method" aria-label="Vì sao tôi tạo ra Beyond Fear">
            <Reveal>
              <div className="ins-kicker">Vì sao tôi tạo ra Beyond Fear™</div>
              <h2>Inner Safety Method™</h2>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="ins-method-intro">
                Từ hành trình của chính mình và hơn 4 năm đồng hành cùng khách hàng, tôi phát triển <strong>Inner Safety Method™</strong> — một phương pháp giúp nhìn vào những lớp nền phía sau hành vi và cách chúng ảnh hưởng đến lựa chọn của chúng ta.
              </p>
            </Reveal>

            <div className="ins-process" role="list" aria-label="5 bước của Inner Safety Method">
              {STEPS.map((step, index) => (
                <motion.div
                  className="ins-step"
                  role="listitem"
                  key={step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
                >
                  <span className="ins-step-num">0{index + 1}</span>
                  <span className="ins-step-label">{step}</span>
                </motion.div>
              ))}
            </div>

            <Reveal delay={0.08}>
              <p className="ins-method-after">
                <strong>Beyond Fear™</strong> là sự cô đọng của tiến trình này thành một hành trình 7 ngày, giúp bạn nhận diện những khuôn mẫu đang ảnh hưởng đến cách mình lựa chọn và từng bước xây dựng khả năng tự dẫn dắt.
              </p>
            </Reveal>
          </section>

          {/* 4. Proof + philosophy */}
          <section className="ins-proof" aria-label="Kinh nghiệm thực tế và triết lý đồng hành">
            <Reveal>
              <figure className="ins-event-frame">
                <img src={ngaEvent} alt="Nga Alchemist chia sẻ trực tiếp tại một sự kiện" loading="lazy" />
                <figcaption>Nga Alchemist chia sẻ trực tiếp tại một sự kiện.</figcaption>
              </figure>
            </Reveal>

            <div className="ins-belief">
              <Reveal>
                <p className="ins-belief-kicker">Điều tôi tin</p>
                <p className="ins-belief-lead">
                  Sự thay đổi thực sự bắt đầu khi những điều bạn hiểu về bản thân trở thành những lựa chọn bạn thực sự sống mỗi ngày.
                </p>
              </Reveal>

              <Reveal delay={0.06}>
                <p className="ins-closing">
                  “Nỗi sợ có thể vẫn xuất hiện. Nhưng bạn không cần để nó tự động quyết định thay mình.”
                </p>
                <span className="ins-sign">Nga Alchemist</span>
                <span className="ins-tagline">Tự dẫn dắt · Tự trao quyền · Tự tạo ra thực tại</span>
              </Reveal>
            </div>
          </section>
        </div>
      </section>
    </MotionConfig>
  );
}
