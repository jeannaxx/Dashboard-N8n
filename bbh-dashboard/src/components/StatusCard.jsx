export default function StatusCard({ label, status = "ok", current = null, total = null }) {
  const offline = status === "offline";

  return (
    <div
      className={`rounded-2xl p-5 ${
        offline
          ? "bg-red-soft border-2 border-red"
          : "bg-card border border-line"
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        <span
          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
            offline ? "bg-red" : "bg-green"
          }`}
        />
        <span
          className={`text-sm font-medium ${
            offline ? "text-red" : "text-muted"
          }`}
        >
          {label}
        </span>
      </div>

      {offline ? (
        <p className="text-2xl font-bold text-red">Offline</p>
      ) : (
        <p className="text-2xl font-semibold text-ink">
          {current ?? "–"}
          <span className="text-muted font-normal mx-2">/</span>
          {total ?? "–"}
        </p>
      )}
    </div>
  );
}
