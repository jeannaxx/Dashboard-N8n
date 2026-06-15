const MOCK_LOGS = [
  {
    time: "08/06 05:22",
    subjectType: "patient",
    subject: "HN-2019-001",
    subjectId: null,
    action: "ส่ง report",
    ref: "RPT-20260608-0002",
  },
  {
    time: "08/06 05:23",
    subjectType: "doctor",
    subject: "นพ.วิศรุต แย้มประยูร",
    subjectId: "DR001",
    action: "วิเคราะห์เสร็จ",
    ref: "RPT-20260608-0003",
  },
  {
    time: "08/06 05:25",
    subjectType: "doctor",
    subject: "นพ.วิศรุต แย้มประยูร",
    subjectId: "DR001",
    action: "วิเคราะห์เสร็จ",
    ref: "RPT-20260608-0004",
  },
  {
    time: "08/06 05:42",
    subjectType: "patient",
    subject: "HN-2019-001",
    subjectId: null,
    action: "ส่ง report",
    ref: "RPT-20260608-0005",
  },
  {
    time: "08/06 05:42",
    subjectType: "patient",
    subject: "HN-2019-001",
    subjectId: null,
    action: "ส่ง report",
    ref: "RPT-20260608-0006",
  },
  {
    time: "08/06 05:43",
    subjectType: "doctor",
    subject: "พญ.ณัฐธยาน์ เดชา",
    subjectId: "DR002",
    action: "วิเคราะห์เสร็จ",
    ref: "RPT-20260608-0007",
  },
  {
    time: "08/06 05:44",
    subjectType: "doctor",
    subject: "พญ.ณัฐธยาน์ เดชา",
    subjectId: "DR002",
    action: "วิเคราะห์เสร็จ",
    ref: "RPT-20260608-0008",
  },
];

export default function ActivityBlock() {
  return (
    <div className="bg-card rounded-2xl border border-line overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
        <div className="w-10 h-10 rounded-xl bg-line flex items-center justify-center text-brown">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-ink">Activity</p>
          <p className="text-xs text-muted">ความเคลื่อนไหว</p>
        </div>
        <span className="ml-auto text-xs text-muted bg-bg px-2.5 py-1 rounded-full">
          {MOCK_LOGS.length} รายการ
        </span>
      </div>

      {/* Log table */}
      <div className="overflow-x-auto">
        {/* Column headers */}
        <div className="grid grid-cols-[100px_1fr_auto_140px] gap-x-4 px-5 py-2 border-b border-line bg-bg text-xs font-medium text-muted">
          <span>เวลา</span>
          <span>ผู้ดำเนินการ</span>
          <span>การกระทำ</span>
          <span>อ้างอิง</span>
        </div>

        <ul className="divide-y divide-line max-h-72 overflow-y-auto">
          {MOCK_LOGS.map((log, i) => (
            <li
              key={i}
              className="grid grid-cols-[100px_1fr_auto_140px] gap-x-4 items-center px-5 py-2.5 text-sm hover:bg-bg transition-colors"
            >
              {/* Time */}
              <span className="font-mono text-xs text-muted whitespace-nowrap">
                {log.time}
              </span>

              {/* Subject */}
              <span className="flex items-center gap-1.5 min-w-0">
                {log.subjectType === "patient" ? (
                  <span className="font-mono font-semibold text-green-deep truncate">
                    {log.subject}
                  </span>
                ) : (
                  <>
                    <span className="text-ink truncate">{log.subject}</span>
                    {log.subjectId && (
                      <span className="text-xs font-mono text-green-deep shrink-0">
                        ({log.subjectId})
                      </span>
                    )}
                  </>
                )}
              </span>

              {/* Action */}
              <span className="text-ink whitespace-nowrap">{log.action}</span>

              {/* Ref ID */}
              <span className="font-mono text-xs text-amber font-medium text-right truncate">
                {log.ref}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}