import C from "./config";
import useMusic from "./hooks/useMusic";
import Countdown from "./components/Countdown";
import Calendar from "./components/Calendar";
import Quiz from "./components/Quiz";


const GRADS = ["#7b1e32,#d9c3a0", "#d9c3a0,#f3e9d9", "#7b1e32,#4a0f1f", "#e8d5b5,#c9a97c", "#7b1e32,#e8d5b5", "#4a0f1f,#c9a97c"];const tile = (src, i) => ({ backgroundImage: src ? `url(${src})` : `linear-gradient(135deg,${GRADS[i]})` });

const Section = ({ id, title, sub, children }) => (
  <section id={id}>
    <h2>{title}</h2>
    {sub && <p className="sub">{sub}</p>}
    {children}
  </section>
);

const fmt = (d) => d.toISOString().replace(/[-:]|\.\d+/g, "");

export default function App() {
  const music = useMusic();
  const D = new Date(C.date), end = new Date(+D + 4 * 36e5);
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${C.a} & ${C.b} Wedding`)}&dates=${fmt(D)}/${fmt(end)}&location=${encodeURIComponent(`${C.venue}, ${C.addr}`)}`;
  const map = C.mapLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${C.venue} ${C.addr}`);
  const wa = `https://wa.me/${C.wa}?text=${encodeURIComponent(`Hello! I’m confirming my attendance at ${C.a} & ${C.b}’s wedding. Name: `)}`;

  const open = () => { music.play(); document.getElementById("welcome").scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <button className="mus" onClick={music.toggle} aria-label="Toggle music">{music.on ? "♪" : "×"}</button>

      <section className="hero">
  {C.hero && <img className="hero-bg" src={C.hero} alt="" />}
  <p>Together with their families</p>
  <h1>{C.a} <span className="amp">&amp;</span> {C.b}</h1>
  <p style={{ marginTop: 14 }}>{C.dateText}</p>
  <button className="btn" onClick={open}>Open Invitation ♡</button>
</section>

      <Section id="welcome" title="Welcome" sub="A message from us">
        <div className="card"><p style={{ margin: 0 }}>{C.welcome}</p></div>
        <div className="video">
  {!C.video ? "▶ Our welcome film"
    : C.video.includes("youtu")
      ? <iframe
          src={`https://www.youtube.com/embed/${C.video.split(/youtu\.be\/|v=|embed\//)[1].split(/[?&]/)[0]}`}
          title="Welcome film" allow="autoplay; encrypted-media; fullscreen" allowFullScreen
          style={{ width: "100%", height: "100%", border: 0 }} />
      : <video src={C.video} controls playsInline />}
</div>
      </Section>

      <Section id="story" title="Our Love Story" sub="How it all began">
        {C.story.map(([t, p]) => <div className="story" key={t}><h3>{t}</h3><p>{p}</p></div>)}
      </Section>

      <Section id="count" title="Counting Down" sub="Until we say “I do”">
        <Countdown date={C.date} />
      </Section>

      <Section id="date" title="Save the Date" sub={D.toLocaleString("en", { month: "long", year: "numeric" })}>
        <Calendar date={C.date} />
        <a className="btn o" href={gcal} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
      </Section>

      <Section id="where" title="The Venue">
        <div className="card"><h3>{C.venue}</h3><p className="mut">{C.addr}</p></div>
        <a className="btn" href={map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </Section>

      <Section id="prog" title="Order of the Day" sub="Wedding programme">
        <div className="tl">{C.prog.map(([t, e]) => <div key={t}><b>{t}</b><span>{e}</span></div>)}</div>
      </Section>

      <Section id="gallery" title="Gallery" sub="Moments we treasure">
        <div className="gal">
          {Array.from({ length: Math.max(6, C.photos.length) }, (_, i) => (
            <div key={i} style={tile(C.photos[i], i)}>{!C.photos[i] && `Photo ${i + 1}`}</div>
          ))}
        </div>
      </Section>

      <Section id="dress" title="Dress Code" sub={C.dress}>
      <div className="sw">
  {C.colors.map((c) => (
    <i key={c.hex} tabIndex={0} data-name={c.name} title={c.name} style={{ background: c.hex }} />
  ))}
</div>
        <div className="gal">
          {["For her", "For him"].map((l, i) => (
            <div key={l} style={tile(C.dressPics[i], i + 2)}>{!C.dressPics[i] && l}</div>
          ))}
        </div>
      </Section>

      <Section id="gift" title="Gifting" sub="Your presence is the greatest gift we could ask for. However, should you wish to bless us with a gift, we would be most grateful for your kind gesture">
{C.acct.map((a) => <b className="acct" key={a}>{a}</b>)}      </Section>

      <Section id="quiz" title="How Well Do You Know Us?" sub="Tap an answer">
        <Quiz questions={C.quiz} />
      </Section>

     <Section id="rsvp" title="RSVP" sub={C.rsvpBy}>
  <iframe
    className="rsvp-frame"
    src={C.rsvpEmbed}
    title="RSVP form"
    loading="lazy"
  >
    Loading…
  </iframe>
  <a className="btn o" href={C.rsvpEmbed.replace("?embedded=true", "")} target="_blank" rel="noopener noreferrer">
    Trouble loading? Open the form
  </a>
</Section>

      <footer>With love, {C.a} &amp; {C.b} ♡</footer>
    </>
  );
}
