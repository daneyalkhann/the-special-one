"use client";
import { useEffect, useState } from "react";

const defaults = {
  title: "The Main Character ✨",
  subtitle: "Today is all about you.",
  intro: "A little page made with lots of love, just for you.",
  final_message: "Keep smiling, keep shining. You deserve all the happiness in the world. Happy Birthday! 💗",
  cover_url: "",
  photos: [] as { url: string; caption?: string }[],
  notes: [
    "You make ordinary days feel special. 💌",
    "I hope this year gives you a hundred reasons to smile. ✨",
    "Even from miles away, someone is wishing you the happiest birthday. 💗"
  ],
  songs: [
    { title: "I Like Me Better", artist: "Lauv", url: "" },
    { title: "Birds of a Feather", artist: "Billie Eilish", url: "" },
    { title: "Golden Hour", artist: "JVKE", url: "" }
  ]
};

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [content, setContent] = useState<any>(defaults);
  const [slide, setSlide] = useState(0);
  const [note, setNote] = useState<number | null>(null);

  async function unlock(e: any) {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: pass })
      });
      const data = await response.json();
      if (!response.ok) { setError(data.error || "That code didn't work. Try again."); return; }
      setUnlocked(true);
    } catch { setError("Couldn't open the page. Please try again."); }
  }

  useEffect(() => {
    if (!unlocked) return;
    fetch("/api/content").then(r => r.json()).then(data => {
      if (data.content) setContent({ ...defaults, ...data.content });
    }).catch(() => {});
  }, [unlocked]);

  const photos = content.photos?.length
    ? content.photos
    : (content.cover_url ? [{ url: content.cover_url, caption: "A favourite moment ♡" }] : []);
  useEffect(() => {
    if (photos.length < 2) return;
    const timer = setInterval(() => setSlide(current => (current + 1) % photos.length), 5000);
    return () => clearInterval(timer);
  }, [photos.length]);

  if (!unlocked) return (
    <main className="gate">
      <div className="gatecard">
        <div className="spark">✦　♡　✦</div>
        <p className="eyebrow">A LITTLE SURPRISE AWAITS</p>
        <h1>The Main Character ✨</h1>
        <p>This little birthday page is private. Enter your passcode to step inside.</p>
        <form onSubmit={unlock}>
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Enter passcode" required />
          <button>Open your surprise ♡</button>
        </form>
        {error && <small className="error">{error}</small>}
        <small className="footnote">Made with a little extra love, from a distance.</small>
      </div>
    </main>
  );

  return (
    <main className="simplePage">
      <header className="simpleHero">
        <p className="eyebrow">A LITTLE PAGE, JUST FOR YOU</p>
        <h1>{content.title}</h1>
        <p>{content.subtitle}</p>
        <span className="tinyHeart">♡</span>
        <p className="intro">{content.intro}</p>
      </header>

      <section className="simpleSection" id="memories">
        <p className="eyebrow">LITTLE MOMENTS</p>
        <h2>Memories in pictures</h2>
        {photos.length ? (
          <div className="slideshow">
            <button className="slideArrow" onClick={() => setSlide((slide - 1 + photos.length) % photos.length)} aria-label="Previous photo">‹</button>
            <figure className="slideFrame">
              <img src={photos[slide % photos.length].url} alt={photos[slide % photos.length].caption || "Birthday memory"} />
              <figcaption>{photos[slide % photos.length].caption || "A moment worth keeping ♡"}</figcaption>
            </figure>
            <button className="slideArrow" onClick={() => setSlide((slide + 1) % photos.length)} aria-label="Next photo">›</button>
          </div>
        ) : <div className="empty">♡<br/><b>Your photos will appear here.</b><small>Add them in the private editor.</small></div>}
        {photos.length > 1 && <div className="dots">{photos.map((_: any, i: number) => <button key={i} className={i === slide ? "dot active" : "dot"} onClick={() => setSlide(i)} aria-label={"Go to photo " + (i + 1)} />)}</div>}
        {photos.length > 1 && <small className="hint">Photos change automatically — or use the arrows.</small>}
      </section>

      <section className="simpleSection soft" id="messages">
        <p className="eyebrow">A FEW WORDS FOR YOU</p>
        <h2>Open a little message 💌</h2>
        <div className="messageCards">
          {content.notes?.map((message: string, i: number) => (
            <button className="messageCard" key={i} onClick={() => setNote(note === i ? null : i)}>
              <span>✉</span><b>{note === i ? message : ["A little reminder", "A birthday wish", "A note from afar"][i % 3]}</b>
              <small>{note === i ? "♡" : "Tap to open"}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="simpleSection" id="music">
        <p className="eyebrow">PRESS PLAY</p>
        <h2>Your little soundtrack 🎵</h2>
        <div className="simpleSongs">
          {content.songs?.map((song: any, i: number) => (
            <div className="simpleSong" key={i}>
              <span>0{i + 1}</span><div><b>{song.title}</b><small>{song.artist}</small></div>
              {song.url ? <a href={song.url} target="_blank" rel="noreferrer">Listen ↗</a> : <small>Add link in editor</small>}
            </div>
          ))}
        </div>
        <p className="hint">Tap a song to listen. Your browser may open its music app.</p>
      </section>

      <section className="simpleEnding">
        <span>🎂</span>
        <p className="eyebrow">ONE LAST WISH</p>
        <h2>Keep being wonderfully you.</h2>
        <p>{content.final_message}</p>
        <i>With lots of love ♡</i>
      </section>
      <footer className="simpleFooter">The Main Character ✨</footer>
    </main>
  );
}
