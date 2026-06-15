export default function StatusStrip() {
  return (
    <div className="flex items-center justify-between px-2 py-4 text-xs text-muted">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green" />
          ปกติ
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red" />
          ขัดข้อง
        </span>
      </div>
      <span>
        Status board &middot; Bento layout &middot;{" "}
        <span className="text-brown font-medium">#8A7B63</span>
        {" / "}
        <span className="text-green-deep font-medium">#16A77C</span>
      </span>
    </div>
  );
}