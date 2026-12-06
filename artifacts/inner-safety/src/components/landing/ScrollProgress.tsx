import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

// Đường tiến độ vàng rất mảnh ở mép trên khi cuộn trang.
// Đặt một lần ở cấp trang (ví dụ ngay trên Hero trong trang chính): <ScrollProgress />
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #F5C560, #FFE08A)",
        boxShadow: "0 0 8px rgba(245,197,96,.6)",
      }}
    />
  );
}
