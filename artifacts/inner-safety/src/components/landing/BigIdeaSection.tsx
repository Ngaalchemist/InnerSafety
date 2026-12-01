import {
  Flower2,
  Hourglass,
  Brain,
  Settings,
  Users,
  ShieldHalf,
  RefreshCw,
} from "lucide-react";

/**
 * Ảnh nền: lưu file big-idea-bg.webp vào
 * artifacts/inner-safety/public/big-idea-bg.webp
 */
const BG_SRC = "/big-idea-bg.webp";

const traits = [
  { icon: Hourglass, label: "Trì hoãn" },
  { icon: Settings, label: "Kiểm soát" },
  { icon: Brain, label: "Tự nghi ngờ" },
  { icon: Users, label: "Làm hài lòng" },
  { icon: ShieldHalf, label: "Thu mình" },
  { icon: RefreshCw, label: "Quay về\nđiều quen thuộc" },
];

export function BigIdeaSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#12061c] text-white [container-type:inline-size] lg:aspect-video">
      {/* ===== Nền ===== */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_40%,#2a0f3d_0%,#14061f_60%,#0d0415_100%)]" />
      <img
        src={BG_SRC}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover object-right opacity-40 lg:opacity-100"
      />
      {/* lớp tối bên trái để chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#12061c]/90 via-[#12061c]/55 to-transparent lg:from-[#12061c]/60 lg:via-[#12061c]/20 lg:to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-[#12061c]/70 to-transparent" />

      {/* ===== Nội dung ===== */}
      <div className="relative z-10 h-full">
        <div className="flex h-full flex-col px-6 py-10 lg:px-[6.3cqw] lg:py-[2.4cqw]">
          <div>
            <div className="mb-5 flex items-center gap-3 text-[#f2c879] lg:mb-[1.1cqw] lg:gap-[.8cqw]">
              <span aria-hidden className="h-px w-10 bg-[#f2c879] lg:w-[3.9cqw]" />
              <Flower2 className="h-6 w-6 lg:h-[2cqw] lg:w-[2cqw]" strokeWidth={1.4} />
              <span className="text-xs font-semibold tracking-[.28em] lg:text-[1.1cqw]">BIG IDEA</span>
              <span aria-hidden className="h-px w-10 bg-[#f2c879] lg:w-[3.9cqw]" />
            </div>

            <h2 className="max-w-[680px] font-serif text-[clamp(1.9rem,7vw,3.2rem)] font-semibold leading-[1.05] tracking-[-.01em] text-[#fff3dc] lg:max-w-none lg:text-[3.2cqw]">
              BẠN CÓ THỂ ĐANG{" "}<br className="hidden lg:block" />
              SINH TỒN CHẠY NGẦM{" "}<br className="hidden lg:block" />
              MÀ KHÔNG HỀ NHẬN RA.
            </h2>
            <div aria-hidden className="mb-5 mt-3 h-[2px] w-[92%] bg-gradient-to-r from-[#f2c879] via-[#fff0ce] to-transparent shadow-[0_0_12px_#f2c879] lg:mb-[1.5cqw] lg:mt-[.8cqw] lg:w-[33cqw]" />

            <p className="mb-2 text-lg font-bold text-white lg:mb-[.5cqw] lg:text-[1.7cqw]">Bạn không thiếu kiến thức.</p>
            <p className="mb-5 max-w-[650px] text-base leading-snug text-white/95 lg:mb-[1.3cqw] lg:max-w-[46cqw] lg:text-[1.25cqw]">
              Bạn đã đọc. Đã thiền. Đã chữa lành. Đã hiểu về tiềm thức, năng lượng, manifestation…
            </p>

            <div className="border-l-2 border-[#f2c879]/80 py-1 pl-4 lg:max-w-[46cqw] lg:pl-[1.4cqw]">
              <p className="text-base font-bold leading-snug text-[#ffc64d] lg:text-[1.35cqw]">
                Nhưng <em>hiểu</em> rất <em>nhiều</em> không có nghĩa những phản ứng cũ đã ngừng điều khiển lựa chọn của bạn.
              </p>
            </div>
          </div>

          <div className="mt-auto pt-8 lg:pt-0">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/90 lg:mb-[.9cqw] lg:text-[1.1cqw]">
              VÒNG LẶP SINH TỒN THƯỜNG BIỂU HIỆN NHƯ:
            </p>

            {/* 6 viên "phản ứng cũ" */}
            <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-[.6cqw]">
              {traits.map(({ icon: Icon, label }, i) => (
                <div
                  key={i}
                  className={`flex min-h-[72px] flex-col items-center justify-center rounded-full border border-[#e88bca]/60 bg-[#1b0b26]/60 px-3 py-2 text-center text-sm leading-tight text-white shadow-[0_0_14px_#d75caf44,inset_0_0_10px_#d75caf22] sm:min-w-[112px] lg:min-h-[4.7cqw] lg:px-[.7cqw] lg:py-[.3cqw] lg:text-[.95cqw] ${
                    i === traits.length - 1 ? "lg:min-w-[8.7cqw]" : "lg:min-w-[7.35cqw]"
                  }`}
                >
                  <Icon className="mb-1 h-5 w-5 text-[#ffd9a0] lg:mb-[.25cqw] lg:h-[1.7cqw] lg:w-[1.7cqw]" strokeWidth={1.4} />
                  <span className="whitespace-pre-line">{label}</span>
                </div>
              ))}
            </div>

            {/* Lối ra */}
            <div className="mt-5 lg:mt-[1.4cqw]">
              <div className="inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-full border border-[#f2c879] bg-[#12091c]/85 px-6 py-3 shadow-[0_0_26px_#f2c87944,inset_0_0_14px_#f2c87922] lg:gap-x-[1.4cqw] lg:px-[2.4cqw] lg:py-[.8cqw]">
                <span className="text-base font-bold tracking-wide text-[#ffc04d] lg:text-[1.6cqw]">LỐI RA:</span>
                <span aria-hidden className="hidden h-6 w-px bg-[#f2c879]/60 sm:block lg:h-[2cqw]" />
                <span className="font-serif text-lg font-bold text-[#fff3dc] lg:text-[1.7cqw]">Trở Về Nền / Inner Safety Method™</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
