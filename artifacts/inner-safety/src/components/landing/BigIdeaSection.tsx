import {
  Hourglass,
  Brain,
  SlidersHorizontal,
  Users,
  ShieldCheck,
  RefreshCw,
  Target,
} from "lucide-react";

/**
 * Ảnh nền: lưu file big_idea_background.webp vào
 * artifacts/inner-safety/public/big_idea_background.webp
 */
const BG_SRC = "/big_idea_background.webp";

const row1 = [
  { icon: Hourglass, label: "trì hoãn" },
  { icon: Brain, label: "tự nghi ngờ" },
  { icon: SlidersHorizontal, label: "kiểm soát" },
];

const row2 = [
  { icon: Users, label: "làm hài lòng" },
  { icon: ShieldCheck, label: "thu mình" },
  { icon: RefreshCw, label: "quay về điều quen thuộc" },
];

function PillRow({ items }: { items: typeof row1 }) {
  return (
    <div className="flex flex-wrap gap-2.5 lg:gap-[.9em]">
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 bg-[#1b0f2e]/65 px-4 py-2 text-sm font-semibold text-white shadow-[inset_0_0_10px_rgba(139,92,246,.18)] sm:text-base lg:h-[2.7em] lg:gap-[.6em] lg:px-[1.1em] lg:py-0 lg:text-[1em] lg:whitespace-nowrap"
        >
          <Icon className="h-5 w-5 shrink-0 text-white lg:h-[1.3em] lg:w-[1.3em]" strokeWidth={1.6} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function BigIdeaSection() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#0b0514] text-white lg:[font-size:clamp(11px,calc(100svh/48),16px)]"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {/* ===== Nền ===== */}
      <img
        src={BG_SRC}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[75%_center] opacity-45 lg:inset-auto lg:inset-y-0 lg:right-0 lg:h-full lg:w-auto lg:max-w-none lg:opacity-100 lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_28%)] lg:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_28%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0514]/80 via-[#0b0514]/60 to-[#0b0514]/90 lg:hidden" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,3,18,.92) 0%, rgba(9,3,18,.8) 38%, rgba(9,3,18,.4) 55%, rgba(9,3,18,0) 68%)",
        }}
      />

      {/* ===== Nội dung (cùng khung với Hero) ===== */}
      <div className="relative z-10 px-4 py-10 sm:px-10 lg:px-12 lg:py-[2.5em]">
        <div className="mx-auto max-w-[1280px]">
          <div className="lg:max-w-[58%]">
            {/* Tiêu đề */}
            <h2
              className="font-bold uppercase text-[clamp(1.6rem,7vw,2.4rem)] leading-[1.15] tracking-[-.005em] lg:whitespace-nowrap lg:text-[2.6em] lg:leading-[1.2]"
              style={{
                background: "linear-gradient(180deg, #ffd875 0%, #f5b63a 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 14px rgba(247,183,49,.25))",
              }}
            >
              BẠN CÓ THỂ ĐANG SINH TỒN{" "}<br className="hidden lg:block" />
              CHẠY NGẦM MÀ KHÔNG HỀ{" "}<br className="hidden lg:block" />
              NHẬN RA.
            </h2>

            {/* Đường vàng */}
            <div
              aria-hidden
              className="mt-3 h-[2px] w-[92%] lg:mt-[.6em] lg:w-[85%]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(247,193,78,.25), #f7c14e 20%, #fff0c2 50%, #f7c14e 80%, transparent)",
                boxShadow: "0 0 14px rgba(247,193,78,.6)",
              }}
            />

            {/* Bạn không thiếu kiến thức */}
            <p className="mt-4 text-xl font-bold italic text-white lg:mt-[.7em] lg:text-[1.5em] lg:leading-[1.25]">
              Bạn không thiếu kiến thức.
            </p>
            <div
              aria-hidden
              className="mt-1 h-[3px] w-16 rounded-full lg:mt-[.4em] lg:w-[3.5em]"
              style={{ background: "linear-gradient(90deg, #a855f7, #7c3aed 60%, transparent)" }}
            />

            {/* Hai đoạn mô tả */}
            <div className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base lg:mt-[.8em] lg:text-[1em] lg:leading-[1.6]">
              <p>Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu về tiềm thức, năng lượng, manifestation…</p>
              <p className="mt-1 lg:mt-[.3em]">
                Nhưng hiểu rất nhiều không có nghĩa những phản ứng cũ <strong className="font-semibold text-white">đã ngừng</strong> điều khiển lựa chọn của bạn.
              </p>
            </div>

            {/* 6 viên */}
            <div className="mt-5 flex flex-col gap-2.5 lg:mt-[1.2em] lg:gap-[.8em]">
              <PillRow items={row1} />
              <PillRow items={row2} />
            </div>

            {/* Khung câu chốt */}
            <div className="mt-5 lg:mt-[1.4em]">
              <div
                className="w-full rounded-2xl px-5 py-4 lg:ml-[.35em] lg:w-fit lg:rounded-[1em] lg:px-[1.6em] lg:py-[.9em] lg:[transform:skewX(-7deg)]"
                style={{
                  border: "2px solid transparent",
                  background:
                    "linear-gradient(rgba(16,7,28,.86), rgba(16,7,28,.86)) padding-box, linear-gradient(115deg, #f6c451 0%, #f6c451 55%, #c26bff 100%) border-box",
                  boxShadow: "0 0 24px rgba(246,196,81,.22), inset 0 0 16px rgba(246,196,81,.12)",
                }}
              >
                <div className="flex items-center gap-4 lg:gap-[1.1em] lg:[transform:skewX(7deg)]">
                  <Target className="h-10 w-10 shrink-0 text-[#f6c451] lg:h-[2.6em] lg:w-[2.6em]" strokeWidth={1.4} />
                  <span aria-hidden className="h-10 w-px shrink-0 bg-white/35 lg:h-[2.4em]" />
                  <p className="text-base italic leading-snug lg:text-[1.2em] lg:leading-[1.45] lg:whitespace-nowrap">
                    <span className="block text-[#f5ecff]">Có thể vấn đề không phải bạn cần học thêm.</span>
                    <span className="block font-bold text-[#ffc83d]">
                      Có thể nền bên trong của bạn chưa theo kịp{" "}<br className="hidden lg:block" />
                      những gì bạn đã hiểu.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
