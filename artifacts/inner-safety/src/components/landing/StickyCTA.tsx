import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Thanh đăng ký cố định ở đáy màn hình: chỉ hiện sau khi cuộn khỏi Hero
// và tự ẩn khi người dùng đã tới khu vực #final-cta.
const GOLD = "#F5C560";
const INK = "#0D0916";
const SANS = "'Be Vietnam Pro', sans-serif";
const BUTTON_BG = "linear-gradient(180deg, #FFDF8A 0%, #F2B440 100%)";

export function StickyCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [atFinal, setAtFinal] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById("final-cta");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setAtFinal(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = pastHero && !atFinal;

  const scrollToCTA = () => {
    document.getElementById("final-cta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pt-3 sm:px-10 lg:px-12"
          style={{
            backgroundColor: "rgba(13,9,22,0.82)",
            borderTop: "1px solid rgba(245,197,96,0.35)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
            fontFamily: SANS,
          }}
        >
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3">
            <span className="hidden min-w-0 items-center gap-3 text-xs uppercase tracking-[0.16em] whitespace-nowrap md:flex lg:text-sm">
              <span className="shrink-0 font-bold" style={{ color: GOLD }}>Beyond Fear</span>
              <span className="text-white/60">|</span>
              <span className="truncate text-white/90">7 ngày bước ra khỏi vòng lặp sinh tồn</span>
            </span>

            <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end md:gap-6">
              <span className="flex items-baseline gap-3">
                <span className="text-xl font-bold text-white sm:text-2xl">444.000đ</span>
                <span className="hidden text-sm text-white/40 line-through sm:inline">1.480.000đ</span>
              </span>
              <button
                onClick={scrollToCTA}
                className="inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition-transform hover:scale-105 sm:px-8"
                style={{ background: BUTTON_BG, color: INK }}
                data-testid="button-sticky-cta"
              >
                ĐĂNG KÝ NGAY
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
