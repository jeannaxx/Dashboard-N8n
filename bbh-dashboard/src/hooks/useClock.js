import { useState, useEffect } from "react";

const pad = (n) => String(n).padStart(2, "0");

export default function useClock() {
  const fmt = (d) => `${pad(d.getHours())} : ${pad(d.getMinutes())} : ${pad(d.getSeconds())}`;
  const [display, setDisplay] = useState(fmt(new Date()));

  useEffect(() => {
    const id = setInterval(() => setDisplay(fmt(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return display;
}
