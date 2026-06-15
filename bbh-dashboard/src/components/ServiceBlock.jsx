const MOCK_SERVICES = [
  { id: 1, status: "online", skeletonW: 140 },
  { id: 2, status: "online", skeletonW: 110 },
  { id: 3, status: "online", skeletonW: 125 },
  { id: 4, status: "online", skeletonW: 95 },
  { id: 5, status: "offline", skeletonW: 130 },
];

const onlineCount = MOCK_SERVICES.filter((s) => s.status === "online").length;

export default function ServiceBlock() {
  return (
    <div className="bg-card rounded-2xl border border-line overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-line flex items-center justify-center text-brown">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-ink">Services</p>
            <p className="text-xs text-muted">สถานะระบบเรียลไทม์</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-amber-soft text-amber text-sm font-semibold">
          {onlineCount} / {MOCK_SERVICES.length}
        </span>
      </div>

      <div className="border-t border-line divide-y divide-line">
        {MOCK_SERVICES.map((svc) => (
          <div
            key={svc.id}
            className={`flex items-center gap-3 px-5 py-3.5 ${svc.status === "offline" ? "bg-red-soft" : ""}`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${svc.status === "offline" ? "bg-red" : "bg-green"}`}
            />
            <div
              className="h-2.5 rounded-full bg-line"
              style={{ width: svc.skeletonW }}
            />
            <span className="flex-1" />
            <span
              className={`text-sm font-medium ${svc.status === "offline" ? "text-red" : "text-green-deep"}`}
            >
              {svc.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}