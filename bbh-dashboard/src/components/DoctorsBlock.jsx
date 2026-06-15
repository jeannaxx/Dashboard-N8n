export default function DoctorsBlock() {
  return (
    <div className="bg-card rounded-2xl border border-line overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
        <div className="w-10 h-10 rounded-xl bg-line flex items-center justify-center text-brown">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-ink">Doctors</p>
          <p className="text-xs text-muted">แพทย์</p>
        </div>
      </div>

      <div className="p-5">
        <div className="rounded-xl border border-dashed border-line h-24" />
      </div>
    </div>
  );
}