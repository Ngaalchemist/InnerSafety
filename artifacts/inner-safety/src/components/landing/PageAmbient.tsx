// Nền chung cho cả trang: một màu tối duy nhất giống Hero (#0D0916), cố định phía sau mọi section.
// Các section để nền trong suốt nên không còn ranh giới giữa các màu nền khác nhau.
// Không có hình trang trí, không có quầng sáng riêng.
const INK = "#0D0916";

export function PageAmbient() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" style={{ background: INK }} />;
}
