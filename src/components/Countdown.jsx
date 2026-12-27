import { useEffect, useState } from "react";
const left = (d) => Math.max(0, new Date(d) - new Date());

export default function Countdown({ date }) {
  const [t, setT] = useState(left(date));
  useEffect(() => {
    const i = setInterval(() => setT(left(date)), 1000);
    return () => clearInterval(i);
  }, [date]);
  const parts = [
    ["Days", Math.floor(t / 864e5)],
    ["Hrs", Math.floor(t / 36e5) % 24],
    ["Min", Math.floor(t / 6e4) % 60],
    ["Sec", Math.floor(t / 1e3) % 60],
  ];
  return (
    <div className="cd">
      {parts.map(([l, v]) => (
        <div key={l}><b>{v}</b><span>{l}</span></div>
      ))}
    </div>
  );
}
