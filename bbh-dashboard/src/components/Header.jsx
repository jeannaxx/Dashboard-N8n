import logo from "../assets/logo.png";
import useClock from "../hooks/useClock";

export default function Header({ alertCount = 1 }) {
  const time = useClock();

  return (
    <div className="px-6 pt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="BBH logo" className="h-13 w-13" />
          <div>
            <h3 className="font-bold text-brown-deep">BBH &bull; Status</h3>
            <span className="text-xs text-[#70695c]">
              Asia's First and Finest
              <br />
              Functional Medicine Hospital
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {alertCount > 0 && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-soft border border-amber text-amber text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-amber shrink-0" />
              มี {alertCount} บริการขัดข้อง
            </span>
          )}
          <span className="font-mono font-bold text-xl text-ink tracking-widest">
            {time}
          </span>
        </div>
      </div>
      <hr className="border-line mt-4" />
    </div>
  );
}
