import Header from "./components/Header.jsx";
import StatusCard from "./components/StatusCard.jsx";
import ServiceBlock from "./components/ServiceBlock.jsx";
import ReportsBlock from "./components/ReportsBlock.jsx";
import ActivityBlock from "./components/ActivityBlock.jsx";
import DoctorsBlock from "./components/DoctorsBlock.jsx";
import StatusStrip from "./components/StatusStrip.jsx";

const SUMMARY_CARDS = [
  { label: "บริการออนไลน์", status: "ok" },
  { label: "หมอเชื่อมระบบ", status: "ok" },
  { label: "Reports พร้อมส่ง", status: "ok" },
  { label: "Tunnel / ngrok", status: "offline" },
];

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8EFDF" }}>
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">

        {/* Header card */}
        <div className="bg-card rounded-3xl shadow-sm">
          <Header alertCount={1} />
        </div>

        {/* 2×2 summary grid */}
        <div className="grid grid-cols-2 gap-4">
          {SUMMARY_CARDS.map((card) => (
            <StatusCard key={card.label} {...card} />
          ))}
        </div>

        {/* Main blocks */}
        <ServiceBlock />
        <ReportsBlock />
        <ActivityBlock />
        <DoctorsBlock />

        {/* Footer */}
        <StatusStrip />

      </div>
    </div>
  );
}