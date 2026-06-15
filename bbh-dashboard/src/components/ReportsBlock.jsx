export default function ReportsBlock() {
  return (
    <div className="bg-card rounded-2xl border border-line overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
        <div className="w-10 h-10 rounded-xl bg-line flex items-center justify-center text-brown">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14,2 14,8 20,8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-ink">Reports</p>
          <p className="text-xs text-muted">รายการล่าสุด</p>
        </div>
      </div>

      <div className="p-5">
        <div className="rounded-xl border border-dashed border-line flex items-center justify-center py-10 text-sm text-muted">
          เว้นว่างไว้สำหรับตาราง
        </div>
      </div>
    </div>
  );
}