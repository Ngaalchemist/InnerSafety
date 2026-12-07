// Chỗ giao giữa hai section: không có đường kẻ hay hình nào, chỉ có một vầng sáng rất mờ
// nằm vắt qua ranh giới, để phần cuối section trên và phần đầu section dưới "chung một ánh sáng".
// Chiều cao trong bố cục bằng 0 và nằm dưới mọi nội dung (z âm), không che chữ.
type Align = "center" | "left" | "right";

const X: Record<Align, string> = { center: "50%", left: "32%", right: "68%" };

export function SectionBridge({ align = "center" }: { align?: Align }) {
  return (
    <div aria-hidden="true" className="pointer-events-none relative -z-10 h-0 w-full">
      <div
        style={{
          position: "absolute",
          left: X[align],
          top: 0,
          width: "clamp(560px, 70vw, 1300px)",
          height: "clamp(320px, 38vw, 560px)",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(closest-side, rgba(245,197,96,.05), rgba(124,77,204,.07) 45%, transparent 78%)",
        }}
      />
    </div>
  );
}
