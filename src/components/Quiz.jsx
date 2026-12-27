import { useState } from "react";

export default function Quiz({ questions }) {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const done = qi >= questions.length;

  const answer = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === questions[qi][2]) setScore((s) => s + 1);
    setTimeout(() => { setQi((q) => q + 1); setPicked(null); }, 800);
  };
  const reset = () => { setQi(0); setScore(0); setPicked(null); };

  return (
    <div className="card">
      {done ? (
        <>
          <h3 className="qq">You scored {score}/{questions.length} 🎉</h3>
          <button className="btn" onClick={reset}>Play again</button>
        </>
      ) : (
        <>
          <h3 className="qq">{questions[qi][0]}</h3>
          {questions[qi][1].map((o, i) => {
            const cls = picked === null ? "" : i === questions[qi][2] ? "ok" : picked === i ? "no" : "";
            return <button key={o} className={`opt ${cls}`} disabled={picked !== null} onClick={() => answer(i)}>{o}</button>;
          })}
        </>
      )}
    </div>
  );
}
