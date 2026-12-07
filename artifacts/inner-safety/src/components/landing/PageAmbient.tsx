import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Nền liền mạch cho toàn trang, cố định phía sau mọi section.
// Các section để nền trong suốt nên thấy chung một "không gian": quầng sáng, vòng tròn mảnh,
// biểu tượng vô cực và vài đốm sáng, trôi chậm và dịch khác tốc độ khi cuộn (parallax).
// Đặt <PageAmbient /> làm phần tử ĐẦU TIÊN của trang.
const INK = "#0D0916";
const GOLD = "#F5C560";

const css = `
  .pa-layer { position: absolute; inset: 0; will-change: transform; }
  .pa-orb { position: absolute; border-radius: 9999px; }
  @keyframes pa-drift-a { from { transform: translate3d(0,0,0) scale(1); } to { transform: translate3d(4vw,3vh,0) scale(1.08); } }
  @keyframes pa-drift-b { from { transform: translate3d(0,0,0) scale(1.05); } to { transform: translate3d(-5vw,-4vh,0) scale(1); } }
  @keyframes pa-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes pa-twinkle { 0%, 100% { opacity: .12; } 50% { opacity: .75; } }
  .pa-a { animation: pa-drift-a 28s ease-in-out infinite alternate; }
  .pa-b { animation: pa-drift-b 34s ease-in-out infinite alternate; }
  .pa-spin { animation: pa-spin 240s linear infinite; }
  .pa-tw { animation: pa-twinkle 5s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .pa-a, .pa-b, .pa-spin, .pa-tw { animation: none !important; } }
`;

const sparks = [
  { l: "12%", t: "18%", s: 14, d: "0s" },
  { l: "82%", t: "12%", s: 10, d: "1.4s" },
  { l: "68%", t: "46%", s: 12, d: "2.6s" },
  { l: "24%", t: "62%", s: 10, d: "0.8s" },
  { l: "90%", t: "74%", s: 14, d: "3.2s" },
  { l: "46%", t: "86%", s: 10, d: "2s" },
];

export function PageAmbient() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // Ba lớp dịch lên với tốc độ khác nhau: tạo cảm giác chiều sâu khi cuộn.
  const slow = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-25%"]);
  const mid = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-55%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-95%"]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden" style={{ background: INK }}>
      <style>{css}</style>

      {/* Lớp xa: quầng sáng lớn */}
      <motion.div className="pa-layer" style={{ y: slow }}>
        <div className="pa-orb pa-a" style={{ left: "-18vw", top: "6vh", width: "64vw", height: "64vw", background: "radial-gradient(closest-side, rgba(110,50,160,.34), transparent 72%)" }} />
        <div className="pa-orb pa-b" style={{ right: "-20vw", top: "70vh", width: "58vw", height: "58vw", background: "radial-gradient(closest-side, rgba(245,197,96,.10), transparent 72%)" }} />
        <div className="pa-orb pa-a" style={{ left: "10vw", top: "150vh", width: "56vw", height: "56vw", background: "radial-gradient(closest-side, rgba(150,60,170,.24), transparent 72%)" }} />
      </motion.div>

      {/* Lớp giữa: vòng tròn mảnh và biểu tượng vô cực */}
      <motion.div className="pa-layer" style={{ y: mid }}>
        <div className="pa-spin" style={{ position: "absolute", right: "-14vmin", top: "20vh", width: "92vmin", height: "92vmin", borderRadius: "9999px", border: `1px solid ${GOLD}1f` }} />
        <div className="pa-spin" style={{ position: "absolute", left: "-26vmin", top: "110vh", width: "130vmin", height: "130vmin", borderRadius: "9999px", border: "1px solid rgba(185,138,245,.16)", animationDirection: "reverse" }} />
        <svg viewBox="0 0 1000 400" fill="none" style={{ position: "absolute", left: "50%", top: "62vh", width: "92vw", maxWidth: 1500, transform: "translateX(-50%)" }}>
          <defs>
            <linearGradient id="pa-inf" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7C4DCC" />
              <stop offset="0.5" stopColor={GOLD} />
              <stop offset="1" stopColor="#7C4DCC" />
            </linearGradient>
          </defs>
          <path
            d="M500 200C420 90 170 50 150 200C170 350 420 310 500 200C580 90 830 50 850 200C830 350 580 310 500 200Z"
            stroke="url(#pa-inf)"
            strokeWidth="1.4"
            strokeOpacity="0.14"
          />
        </svg>
      </motion.div>

      {/* Lớp gần: đốm sáng nhấp nháy */}
      <motion.div className="pa-layer" style={{ y: fast }}>
        {sparks.map((p, i) => (
          <span key={i} className="pa-tw" style={{ position: "absolute", left: p.l, top: p.t, color: GOLD, fontSize: p.s, lineHeight: 1, animationDelay: p.d }}>
            ✦
          </span>
        ))}
      </motion.div>
    </div>
  );
}
