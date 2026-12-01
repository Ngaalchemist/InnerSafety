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
    <div className="flex flex-wrap gap-3 lg:gap-[1.6cqw]">
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 bg-[#1b0f2e]/65 px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_0_10px_rgba(139,92,246,.18)] lg:h-[3.5cqw] lg:gap-[.8cqw] lg:px-[1.5cqw] lg:py-0 lg:text-[1.32cqw] lg:whitespace-nowrap"
        >
          <Icon className="h-5 w-5 shrink-0 text-white lg:h-[1.8cqw] lg:w-[1.8cqw]" strokeWidth={1.6} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function BigIdeaSection() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#0b0514] text-white [container-type:inline-size] lg:aspect-video"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {/* ===== Nền ===== */}
      <img
        src={BG_SRC}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[75%_center] opacity-45 lg:object-center lg:opacity-100"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0514]/80 via-[#0b0514]/60 to-[#0b0514]/90 lg:hidden" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,3,18,.94) 0%, rgba(9,3,18,.85) 34%, rgba(9,3,18,.45) 52%, rgba(9,3,18,0) 66%)",
        }}
      />

      {/* ===== Nội dung ===== */}
      <div className="relative z-10 flex h-full flex-col px-6 py-10 lg:px-0 lg:py-0 lg:pl-[5.9cqw] lg:pt-[2.65cqw]">
        {/* BIG IDEA */}
        <div className="mb-4 flex items-center gap-4 lg:mb-[1.25cqw] lg:h-[2cqw] lg:gap-[1.5cqw]">
          <span className="text-xs font-bold tracking-[.3em] text-[#f2b930] lg:text-[1.2cqw]">BIG IDEA</span>
          <span
            aria-hidden
            className="hidden h-px w-24 sm:block lg:w-[23cqw]"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,.6), transparent)" }}
          />
        </div>

        {/* Tiêu đề */}
        <h2
          className="font-bold uppercase text-[clamp(1.7rem,7.2vw,2.8rem)] leading-[1.15] tracking-[-.005em] lg:whitespace-nowrap lg:text-[3.2cqw] lg:leading-[4.19cqw]"
          style={{
            background: "linear-gradient(180deg, #ffd875 0%, #f5b63a 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 1.2cqw rgba(247,183,49,.25))",
          }}
        >
          BẠN CÓ THỂ ĐANG SINH TỒN{" "}<br className="hidden lg:block" />
          CHẠY NGẦM MÀ KHÔNG HỀ{" "}<br className="hidden lg:block" />
          NHẬN RA.
        </h2>

        {/* Đường vàng */}
        <div
          aria-hidden
          className="mt-3 h-[2px] w-[92%] lg:mt-[.6cqw] lg:h-[.12cqw] lg:w-[41cqw]"
          style={{
            background:
              "linear-gradient(90deg, rgba(247,193,78,.25), #f7c14e 20%, #fff0c2 50%, #f7c14e 80%, transparent)",
            boxShadow: "0 0 14px rgba(247,193,78,.6)",
          }}
        />

        {/* Bạn không thiếu kiến thức */}
        <p className="mt-4 text-xl font-bold italic text-white lg:mt-[.8cqw] lg:text-[2.6cqw] lg:leading-[3.2cqw]">
          Bạn không thiếu kiến thức.
        </p>
        <div
          aria-hidden
          className="mt-1 h-[3px] w-16 rounded-full lg:mt-[.45cqw] lg:h-[.18cqw] lg:w-[4.8cqw]"
          style={{ background: "linear-gradient(90deg, #a855f7, #7c3aed 60%, transparent)" }}
        />

        {/* Hai đoạn mô tả */}
        <div className="mt-4 max-w-[650px] text-base leading-relaxed text-white lg:mt-[.8cqw] lg:max-w-[46.5cqw] lg:text-[1.32cqw] lg:leading-[1.85cqw]">
          <p>Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu về tiềm thức, năng lượng, manifestation…</p>
          <p className="mt-1 lg:mt-[.3cqw]">
            Nhưng hiểu rất nhiều không có nghĩa những phản ứng cũ <strong className="font-semibold">đã ngừng</strong> điều khiển lựa chọn của bạn.
          </p>
        </div>

        {/* 6 viên */}
        <div className="mt-6 flex flex-col gap-3 lg:mt-[1.55cqw] lg:gap-[1.3cqw]">
          <PillRow items={row1} />
          <PillRow items={row2} />
        </div>

        {/* Khung câu chốt */}
        <div className="mt-6 lg:mt-[2.35cqw]">
          <div
            className="w-full rounded-2xl px-5 py-4 lg:ml-[-1cqw] lg:h-[8.4cqw] lg:w-[48.3cqw] lg:rounded-[1.7cqw] lg:px-[2cqw] lg:py-0 lg:[transform:skewX(-7deg)]"
            style={{
              border: "2px solid transparent",
              background:
                "linear-gradient(rgba(16,7,28,.86), rgba(16,7,28,.86)) padding-box, linear-gradient(115deg, #f6c451 0%, #f6c451 55%, #c26bff 100%) border-box",
              boxShadow: "0 0 2cqw rgba(246,196,81,.22), inset 0 0 1.4cqw rgba(246,196,81,.12)",
            }}
          >
            <div className="flex h-full items-center gap-4 lg:gap-[1.7cqw] lg:[transform:skewX(7deg)]">
              <Target className="h-10 w-10 shrink-0 text-[#f6c451] lg:h-[3.4cqw] lg:w-[3.4cqw]" strokeWidth={1.4} />
              <span aria-hidden className="h-10 w-px shrink-0 bg-white/35 lg:h-[3cqw]" />
              <p className="text-base italic leading-snug lg:text-[1.6cqw] lg:leading-[2.2cqw] lg:whitespace-nowrap">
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
    </section>
  );
}
