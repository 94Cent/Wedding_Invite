export default function Calendar({ date }) {
  const D = new Date(date);
  const first = new Date(D.getFullYear(), D.getMonth(), 1).getDay();
  const days = new Date(D.getFullYear(), D.getMonth() + 1, 0).getDate();
  return (
    <div className="card">
      <div className="cal">
        {["S", "M", "T", "W", "T", "F", "S"].map((x, i) => <i key={i} className="h">{x}</i>)}
        {Array.from({ length: first }, (_, i) => <i key={"e" + i} />)}
        {Array.from({ length: days }, (_, i) => (
          <i key={i} className={i + 1 === D.getDate() ? "on" : ""}>{i + 1}</i>
        ))}
      </div>
    </div>
  );
}
