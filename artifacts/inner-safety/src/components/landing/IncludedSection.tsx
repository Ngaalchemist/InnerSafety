import { motion, MotionConfig } from 'framer-motion';
import {
  Play, BookOpen, Users, CalendarDays, Flower2, Moon,
  Scale, Infinity as InfinityIcon, Laptop, ShieldCheck, Zap,
} from 'lucide-react';
import bundleImage from './beyond-fear-included-bundle.png';

const core = [
  { Icon: Play, title: '7 Buổi Học & Thực Hành Có Hướng Dẫn', desc: 'Hành trình 7 ngày giúp bạn nhận diện khuôn mẫu, hiểu điều phía sau và thực hành lựa chọn mới.' },
  { Icon: BookOpen, title: 'Sổ Thực Hành Beyond Fear™', desc: 'Bộ câu hỏi và bài tập để nhìn rõ vòng lặp và tạo phản ứng khác.' },
  { Icon: Users, title: 'Cộng Đồng Học Viên', desc: 'Không gian riêng để chia sẻ, trao đổi và đồng hành cùng nhau.' },
  { Icon: CalendarDays, title: '21 Ngày Tiếp Tục Beyond Fear™', desc: 'Các bài thực hành ngắn giúp bạn củng cố và biến kiến thức thành thói quen.' },
];

const gifts = [
  { Icon: Flower2, title: '5 Phút Trở Về Với Chính Mình' },
  { Icon: Moon, title: 'Audio Buổi Tối — “Tôi Đủ”' },
  { Icon: Scale, title: 'Nặng Hay Nhẹ? — Công Cụ Ra Quyết Định' },
  { Icon: InfinityIcon, title: 'Công Cụ Ngắt Vòng Suy Nghĩ' },
];

const benefits = [
  { Icon: InfinityIcon, title: 'Truy cập trọn đời' },
  { Icon: Laptop, title: 'Học online', desc: 'mọi lúc, mọi nơi' },
  { Icon: ShieldCheck, title: 'Hoàn tiền 7 ngày', desc: 'nếu không phù hợp' },
  { Icon: Users, title: 'Cộng đồng riêng', desc: 'đồng hành cùng bạn' },
  { Icon: Zap, title: 'Bài học ngắn gọn', desc: 'dễ hiểu, dễ áp dụng' },
];

const css = `
  .bf-included {
    position: relative; isolation: isolate; overflow: hidden; color: #fff8ed;
    background: linear-gradient(180deg, #130c19 0%, transparent 16%), radial-gradient(ellipse at 39% 47%, #42233d 0%, #201322 35%, #130c19 72%);
    font-family: 'Be Vietnam Pro', system-ui, sans-serif;
    padding: clamp(26px, 3vw, 48px) 0 28px;
  }
  .bf-included *, .bf-included *::before, .bf-included *::after { box-sizing: border-box; }
  .bf-included-inner { width: min(100% - 168px, 1536px); margin-inline: auto; position: relative; }
  .bf-included-grid { display: grid; grid-template-columns: minmax(0, 2.7fr) minmax(0, 1fr); gap: clamp(24px, 2.5vw, 44px); align-items: center; }
  .bf-included-showcase { min-width: 0; position: relative; align-self: center; }
  .bf-included-heading { position: relative; text-align: center; z-index: 2; margin: 0 auto 21px; }
  .bf-included-heading h2 { margin: 0; color: #ffdcaa; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(31px, 3.45vw, 58px); line-height: 1.06; font-weight: 500; text-shadow: 0 2px 18px #f0b46c40; }
  .bf-included-heading h2 strong { display: block; font-size: 1.1em; font-weight: 600; letter-spacing: -.025em; }
  .bf-included-ribbon { display: inline-flex; align-items: center; gap: 18px; margin: 15px auto 0; padding: 10px clamp(15px, 2vw, 36px); border-radius: 100px; background: linear-gradient(100deg,#e5a05f,#ffd18b,#e6a15d); color: #21121b; font-size: clamp(12px,1.5vw,23px); font-weight: 800; box-shadow: 0 2px 24px #eeb15c40; }
  .bf-included-ribbon span { font-size: .65em; }
  .bf-included-art { position: relative; overflow: hidden; isolation: isolate; aspect-ratio: 1240 / 616; width: 100%; margin: 0 auto; border-radius: 0 0 25px 25px; }
  .bf-included-art img { position: absolute; display: block; width: 134.84%; height: auto; max-width: none; top: 0; left: 0; transform: translateY(-23.38%); }
  .bf-included-art::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg,#211322 0%,transparent 3%,transparent 97%,#211322 100%), linear-gradient(0deg,#1c1120 0%,transparent 7%,transparent 95%,#27182b 100%); }
  .bf-included-halo { position: absolute; z-index: -1; width: 78%; aspect-ratio: 1; border: 1px solid #ffc36a80; border-radius: 50%; left: 11%; top: 0; box-shadow: 0 0 48px #edaa5c3b, inset 0 0 50px #e6a05c20; pointer-events: none; animation: bf-halo 5s ease-in-out infinite; }
  .bf-included-sparkle { position: absolute; pointer-events: none; width: 5px; height: 5px; border-radius: 50%; z-index: 1; background: #ffdd96; box-shadow: 0 0 12px 4px #fcb2548c; animation: bf-sparkle 4s ease-in-out infinite; }
  .bf-included-panel { min-width: 0; position: relative; }
  .bf-included-pill { display: table; text-align: center; color: #ffdb98; border: 1.5px solid #eeb76e; padding: 8px 22px; border-radius: 100px; margin: 0 auto 8px; font-size: clamp(17px, 1.6vw, 26px); font-weight: 700; background: #2b1824; box-shadow: inset 0 0 15px #e9a85038, 0 0 14px #e9a85029; }
  .bf-included-pill.gift { background: linear-gradient(100deg,#efae68,#ffcf8c); color: #25141d; margin-top: 18px; font-size: clamp(16px,1.4vw,23px); }
  .bf-included-list { list-style: none; margin: 0; padding: 0; }
  .bf-included-row { display: grid; grid-template-columns: clamp(37px,3.65vw,60px) minmax(0,1fr); gap: clamp(10px,1.1vw,18px); align-items: start; position: relative; padding: 10px 0; border-bottom: 1px solid #d6a56b32; }
  .bf-included-row:last-child { border-bottom: 0; }
  .bf-included-icon { color: #ffd48a; display: grid; place-items: center; width: 100%; aspect-ratio: 1; border: 1px solid #edb773a0; border-radius: 50%; background: radial-gradient(circle,#dfa05224,transparent 78%); filter: drop-shadow(0 0 7px #e6ad5250); transition: color .25s, box-shadow .25s, transform .25s; }
  .bf-included-icon svg { width: 62%; height: 62%; }
  .bf-included-row:hover .bf-included-icon { color: #fff1b8; box-shadow: 0 0 20px #f5b66b70; transform: scale(1.08); }
  .bf-included-row h3 { color: #fff8ed; font-size: clamp(14px,1.25vw,21px); line-height: 1.23; margin: 0 0 5px; font-weight: 700; }
  .bf-included-row p { margin: 0; font-size: clamp(12px,.94vw,16px); line-height: 1.4; color: #f0e4df; }
  .bf-included-gift { align-items: center; padding-block: 5px; }
  .bf-included-gift h3 { margin: 0; font-size: clamp(13px,1.04vw,17px); font-weight: 600; }
  .bf-included-gift .bf-included-icon { border: 0; background: transparent; box-shadow: none; }
  .bf-included-benefits { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); margin: 22px auto 0; padding: 10px; list-style: none; border: 1px solid #efb87575; border-radius: 28px; background: linear-gradient(140deg,#392226,#1c1221); box-shadow: 0 0 25px #edab5725; }
  .bf-included-benefits li { display: flex; align-items: center; justify-content: center; gap: 13px; min-width: 0; padding: 5px 9px; border-right: 1px solid #d9a66b48; }
  .bf-included-benefits li:last-child { border-right: 0; }
  .bf-included-benefits svg { color: #ffd18b; flex: 0 0 clamp(28px,3vw,48px); width: clamp(28px,3vw,48px); height: auto; transition: filter .3s; }
  .bf-included-benefits li:hover svg { filter: drop-shadow(0 0 9px #f8c377); }
  .bf-included-benefits strong { display: block; font-size: clamp(12px,1vw,17px); color: #fff7ee; }
  .bf-included-benefits span { display: block; font-size: clamp(11px,.93vw,15px); color: #f0e4df; line-height: 1.45; }
  @keyframes bf-halo { 0%,100% { opacity:.5; transform:scale(.98); } 50% { opacity:1; transform:scale(1.025); } }
  @keyframes bf-sparkle { 0%,100% { opacity:.2; transform:translateY(8px) scale(.7); } 50% { opacity:1; transform:translateY(-12px) scale(1.2); } }
  @media(max-width: 1000px) {
    .bf-included-inner { width: min(100% - 36px, 760px); }
    .bf-included-grid { grid-template-columns: 1fr; gap: 20px; }
    .bf-included-heading h2 { font-size: clamp(34px, 6.4vw, 58px); }
    .bf-included-ribbon { font-size: clamp(13px,2.6vw,22px); gap: 9px; }
    .bf-included-panel { width: min(100%, 580px); margin-inline:auto; }
    .bf-included-row { grid-template-columns: 48px minmax(0,1fr); gap:14px; }
    .bf-included-row h3 { font-size: 17px; }
    .bf-included-row p { font-size: 14px; }
    .bf-included-pill { font-size: 22px; }
    .bf-included-pill.gift { font-size: 19px; }
    .bf-included-benefits { grid-template-columns: repeat(2,minmax(0,1fr)); gap:12px; }
    .bf-included-benefits li { justify-content:flex-start; border:0; padding: 5px; }
    .bf-included-benefits li:last-child { grid-column:1/-1; justify-content:center; }
  }
  @media(prefers-reduced-motion: reduce) { .bf-included *, .bf-included *::before, .bf-included *::after { animation: none !important; } }
`;

const rise = { hidden: { opacity: 0, y: 17 }, visible: { opacity: 1, y: 0 } };
const reveal = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

export function IncludedSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bf-included" aria-labelledby="bf-included-title">
        <style>{css}</style>
        <div className="bf-included-inner">
          <div className="bf-included-grid">
            <div className="bf-included-showcase">
              <div className="bf-included-halo" aria-hidden="true" />
              {[{left:'8%',top:'31%'},{left:'89%',top:'20%'},{left:'83%',top:'78%'},{left:'19%',top:'83%'},{left:'62%',top:'12%'}].map((pos, i) => <span key={i} className="bf-included-sparkle" aria-hidden="true" style={{...pos, animationDelay: `-${i * .65}s`}} />)}
              <motion.header className="bf-included-heading" initial="hidden" whileInView="visible" variants={rise} viewport={{ once:true, amount:.3 }} transition={{ duration:.7 }}>
                <h2 id="bf-included-title">Bộ Công Cụ<strong>BEYOND FEAR™</strong></h2>
                <motion.div className="bf-included-ribbon" whileHover={{ scale: 1.025 }}><span>✦</span> TRỌN BỘ 7 CÔNG CỤ THỰC HÀNH <span>✦</span></motion.div>
              </motion.header>
              <motion.div className="bf-included-art" initial={{ opacity:0, y:20, scale:.98 }} whileInView={{ opacity:1, y:0, scale:1 }} viewport={{ once:true, amount:.25 }} transition={{duration:.85}} whileHover={{scale:1.015}}>
                <img src={bundleImage} alt="Minh họa bộ sản phẩm Beyond Fear™: máy tính, sổ thực hành, audio và các thẻ công cụ." width={1672} height={941} loading="lazy" decoding="async" data-testid="img-included-bundle" />
              </motion.div>
            </div>
            <motion.div className="bf-included-panel" initial="hidden" whileInView="visible" viewport={{ once:true, amount:.1 }} variants={reveal}>
              <motion.h3 className="bf-included-pill" variants={rise}>Bạn Nhận Được:</motion.h3>
              <ul className="bf-included-list">
                {core.map(({Icon,title,desc},index) => <motion.li key={title} className="bf-included-row" variants={rise} whileHover={{x:3}} data-testid={`included-core-${index}`}>
                  <div className="bf-included-icon"><Icon size={28} strokeWidth={1.6} aria-hidden="true"/></div>
                  <div><h3>{title}</h3><p>{desc}</p></div>
                </motion.li>)}
              </ul>
              <motion.h3 className="bf-included-pill gift" variants={rise}>✦ Quà Tặng Đi Kèm ✦</motion.h3>
              <ul className="bf-included-list">
                {gifts.map(({Icon,title},index) => <motion.li key={title} className="bf-included-row bf-included-gift" variants={rise} whileHover={{x:3}} data-testid={`included-gift-${index}`}>
                  <div className="bf-included-icon"><Icon size={31} strokeWidth={1.6} aria-hidden="true"/></div>
                  <h3>{title}</h3>
                </motion.li>)}
              </ul>
            </motion.div>
          </div>
          <motion.ul className="bf-included-benefits" aria-label="Quyền lợi học viên" initial="hidden" whileInView="visible" viewport={{once:true, amount:.3}} variants={reveal}>
            {benefits.map(({Icon,title,...rest}) => <motion.li key={title} variants={rise} whileHover={{y:-3}}>
              <Icon size={40} strokeWidth={1.7} aria-hidden="true"/>
              <div><strong>{title}</strong>{'desc' in rest && <span>{rest.desc}</span>}</div>
            </motion.li>)}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
