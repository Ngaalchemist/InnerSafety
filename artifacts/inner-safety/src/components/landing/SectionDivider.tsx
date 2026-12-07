import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Đường chuyển giữa hai section: các hình bán trong suốt đè lên cả phần cuối section trên
// lẫn phần đầu section dưới, nên ranh giới không còn là một đường thẳng cứng.
// Chiều cao thực trong bố cục bằng 0 (lề âm), không làm trang dài thêm.
const GOLD = "#F5C560";
const EASE = [0.22, 1, 0.36, 1] as const;

type Variant = "wave" | "arc" | "orbit";

const css = `
  .sd-root { --sd-h: clamp(110px, 10vw, 180px); position: relative; z-index: 5; height: var(--sd-h);
    margin: calc(var(--sd-h) / -2) 0; pointer-events: none; }
  .sd-glow { position: absolute; left: 50%; top: 50%; width: 72%; height: 170%; transform: translate(-50%, -50%);
    background: radial-gradient(closest-side, rgba(124,77,204,.26), rgba(245,197,96,.06) 60%, transparent 100%);
    animation: sd-pulse 9s ease-in-out infinite alternate; }
  @keyframes sd-pulse { from { opacity: .55; } to { opacity: 1; } }
  .sd-star { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: ${GOLD}; font-size: 18px; line-height: 1;
    text-shadow: 0 0 14px rgba(245,197,96,.7); }
  @media (prefers-reduced-motion: reduce) { .sd-glow { animation: none; } }
`;

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;

export function SectionDivider({ variant = "wave", flip = false }: { variant?: Variant; flip?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const draw = (delay = 0) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 1.8, delay, ease: EASE },
  });

  return (
    <div aria-hidden="true" className="sd-root">
      <style>{css}</style>
      <div className="sd-glow" />
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
        style={{ transform: flip ? "scaleY(-1)" : undefined }}
      >
        <defs>
          <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={GOLD} stopOpacity="0" />
            <stop offset="0.5" stopColor={GOLD} stopOpacity="0.9" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-p`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7C4DCC" stopOpacity="0" />
            <stop offset="0.5" stopColor="#B98AF5" stopOpacity="0.8" />
            <stop offset="1" stopColor="#7C4DCC" stopOpacity="0" />
          </linearGradient>
        </defs>

        {variant === "wave" && (
          <>
            <motion.path d="M0 96 C 260 20, 500 24, 740 84 S 1200 150, 1440 64" stroke={`url(#${uid}-p)`} strokeWidth="10" strokeOpacity="0.16" vectorEffect="non-scaling-stroke" {...draw(0)} />
            <motion.path d="M0 96 C 260 20, 500 24, 740 84 S 1200 150, 1440 64" stroke={`url(#${uid}-g)`} strokeWidth="1.3" vectorEffect="non-scaling-stroke" {...draw(0.1)} />
            <motion.path d="M0 118 C 300 60, 560 70, 760 112 S 1180 160, 1440 100" stroke={`url(#${uid}-p)`} strokeWidth="1" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" {...draw(0.35)} />
          </>
        )}

        {variant === "arc" && (
          <>
            <motion.path d="M0 150 Q 720 -50 1440 150" stroke={`url(#${uid}-p)`} strokeWidth="12" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" {...draw(0)} />
            <motion.path d="M0 150 Q 720 -50 1440 150" stroke={`url(#${uid}-g)`} strokeWidth="1.3" vectorEffect="non-scaling-stroke" {...draw(0.1)} />
            <motion.path d="M160 156 Q 720 10 1280 156" stroke={`url(#${uid}-p)`} strokeWidth="1" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" {...draw(0.35)} />
          </>
        )}

        {variant === "orbit" && (
          <>
            <motion.path d={ellipse(720, 80, 560, 50)} stroke={`url(#${uid}-g)`} strokeWidth="1.1" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" {...draw(0)} />
            <motion.path d={ellipse(720, 80, 360, 30)} stroke={`url(#${uid}-p)`} strokeWidth="1" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" {...draw(0.25)} />
          </>
        )}
      </svg>
      {variant === "orbit" && <span className="sd-star">✦</span>}
    </div>
  );
}
