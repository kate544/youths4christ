import { useState, useEffect, useMemo } from "react";
import "./Youths4ChristSite.css";

/* ---------- EDIT THESE ---------- */
// Keep false until a backend handles M-Pesa / card payments.
const PAYMENTS_READY = false;
const BASE = import.meta.env.BASE_URL;
// true = the church's original logo in the navbar, false = the new design
const USE_ORIGINAL_LOGO = true;

const SLIDES = [
  { src: `${BASE}images/hero-community.webp`, alt: "Young people from Youths 4 Christ smiling together", label: "Community", group: true },
  { src: `${BASE}images/hero-word.png`, alt: "An open Bible with three wooden crosses behind it", label: "The Word" },
  { src: `${BASE}images/hero-worship.png`, alt: "A worshipper with raised hands facing a lit stage and cross", label: "Worship" },
];

const CHURCH = {
  youtube: "https://www.youtube.com/@youthsforchrist_OGM",
  instagram: "https://instagram.com/YOUR_HANDLE",
  tiktok: "https://tiktok.com/@YOUR_HANDLE",
  liveChannelId: "UCZf2tiJNmd8irEYP9fWdZmA", // YouTube channel ID (starts with UC) turns on the live embed
  mpesaPaybill: "000000",
  email: "hello@youths4christ.org",
  serviceTime: "Sundays at 9:00 AM",
};

const EVENTS = [
  { id: "e1", day: "13", month: "Dec", title: "Sunday Service", time: "9:00 AM", place: "Overcomers Christian Mission & YouTube Live", tag: "Service" },
  { id: "e2", day: "13", month: "Dec", title: "Sit Down Session + Movie Afternoon", time: "2:00 PM", place: "Overcomers Christian Mission", tag: "Fellowship" },
  { id: "e3", day: "19", month: "Dec", title: "The Youth Dinner", time: "5:30 PM", place: "Overcomers Christian Mission", tag: "An Evening of Grace" },
  { id: "e4", day: "20", month: "Dec", title: "Worship + Prayer + Fellowship", time: "6:00 PM", place: "Overcomers Christian Mission", tag: "Youth Gathering" },
  { id: "e5", day: "27", month: "Dec", title: "Snacks Afternoon", time: "2:00 PM", place: "Overcomers Christian Mission", tag: "Picnic" },
];

const SERMONS = [
  { id: 1, title: "Sunday Service", speaker: "Youths 4 Christ", date: "Worship Afternoon", topic: "Service", videoId: "-JhJsN8zXAU" },
  { id: 2, title: "Sunday Service Replay", speaker: "Youths 4 Christ", date: "Full service", topic: "Faith", videoId: "gQiAvM9ERyM", start: 10818 },
  { id: 3, title: "Youth Service", speaker: "Youths 4 Christ", date: "Full service", topic: "Purpose", videoId: "zc_CBGT7Tuk" },
  { id: 4, title: "Sunday Service", speaker: "Youths 4 Christ", date: "Full service", topic: "Faith", videoId: "TAFFVF6fDSY" },
  { id: 5, title: "Youth Gathering", speaker: "Youths 4 Christ", date: "Full service", topic: "Prayer", videoId: "W6iS-qEw58w" },
  { id: 6, title: "Worship Afternoon", speaker: "Youths 4 Christ", date: "Worship session", topic: "Prayer", videoId: "8D-84C_aQjo" },
];

const PRODUCTS = [
  { id: "tee", name: "Y4C Logo Tee", price: 1500, tone: "#FFC72C", ink: "#121212" },
  { id: "hood", name: "Hoodie, Purple", price: 3200, tone: "#4B2A8C", ink: "#fff" },
  { id: "cap", name: "Cap", price: 500, tone: "#E8812A", ink: "#121212" },
  { id: "bible", name: "Youth Bible Cover", price: 1200, tone: "#6A3A1C", ink: "#fff" },
  { id: "bottle", name: "Steel Bottle", price: 1100, tone: "#F2A58E", ink: "#121212" },
  { id: "tote", name: "Tote Bag", price: 700, tone: "#121212", ink: "#FFC72C" },
];

const GIVE_TYPES = {
  Tithe: "Your faithful tenth, returned to God's work.",
  Offering: "A free-will gift for this week's ministry.",
  Donation: "Support outreach, missions and youth programs.",
};

const kes = (n) => "KES " + n.toLocaleString("en-KE");

function Logo() {
  return (
    <>
      <img src={`${BASE}images/logo-mark.svg`} alt="" width="48" height="48" />
      <span className="word">
        Youths <b>4</b> Christ
      </span>
    </>
  );
}

export default function Youths4ChristSite() {
  const [topic, setTopic] = useState("All");
  const [current, setCurrent] = useState(SERMONS[0]);
  const [mode, setMode] = useState("live");
  const [type, setType] = useState("Tithe");
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState("M-Pesa");
  const [phone, setPhone] = useState("");
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [going, setGoing] = useState({});

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const shown = useMemo(() => SERMONS.filter((s) => topic === "All" || s.topic === topic), [topic]);
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = items.reduce((t, p) => t + p.price * cart[p.id], 0);
  const add = (id, d = 1) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }));

  const give = (e) => {
    e.preventDefault();
    if (!PAYMENTS_READY) return;
    // TODO: POST { phone, amount, type, method } to your backend (e.g. Daraja STK push).
    // Show success only after the backend confirms the request.
  };

  /* Live tab = the channel's current stream; Sermon replay = the chosen video */
  const embed =
    mode === "live"
      ? `https://www.youtube.com/embed/live_stream?channel=${CHURCH.liveChannelId}`
      : `https://www.youtube.com/embed/${current.videoId}?start=${current.start || 0}`;

  return (
    <div className="y4c">
      <nav>
        <div className="wrap">
          <a className="brand" href="#top">
            {USE_ORIGINAL_LOGO ? (
              <img className="original" src={`${BASE}images/logo-original.png`} alt="Youths 4 Christ" />
            ) : (
              <Logo />
            )}
          </a>
          <div id="menu" className={"links" + (menu ? " open" : "")}>
            {["watch", "events", "give", "shop"].map((id) => (
              <a key={id} className="l" href={`#${id}`} onClick={() => setMenu(false)}>
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
          <button className="btn alt sm cartb" onClick={() => setOpen(true)}>Cart<b>{count}</b></button>
          <button className="tab menub" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <header
        className="hero"
        id="top"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {SLIDES.map((s, i) => (
          <div key={s.src} className={"slide" + (s.group ? " group" : "") + (i === slide ? " on" : "")} aria-hidden={i !== slide}>
            <img src={s.src} alt={s.alt} />
          </div>
        ))}
        <div className="scrim" />
        <div className="wrap">
          <h1>Young people living for Christ.</h1>
          <p>Join our youth community for worship, the Word and real friendships. Watch live, replay sermons and give to what God is doing.</p>
          <div className="row">
            <a className="btn" href="#watch">Watch live</a>
            <a className="btn alt" href="#give">Give online</a>
          </div>
        </div>
        <div className="ctrl">
          <div className="wrap">
            {SLIDES.map((s, i) => (
              <button key={s.label} className="dot" aria-label={`Show slide: ${s.label}`} aria-current={i === slide} onClick={() => setSlide(i)} />
            ))}
            <span className="cap">{SLIDES[slide].label}</span>
          </div>
        </div>
      </header>

      <div className="info">
        <div className="wrap">
          <span>Join us {CHURCH.serviceTime}</span>
          <a href={CHURCH.youtube} target="_blank" rel="noreferrer">Live on YouTube</a>
        </div>
      </div>

      <section id="watch">
        <div className="wrap">
          <h2>Watch</h2><br></br>
          <p className="sub">Stream our service live or replay any sermon, anytime.</p>
          <div className="watch">
            <div>
              <div className="player">
                <iframe key={embed} src={embed} title="Youths 4 Christ player" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              </div>
              {mode === "live" && (
                <p className="note">
                  Nothing playing? We may not be live yet.{" "}
                  <a href={CHURCH.youtube} target="_blank" rel="noreferrer">Visit our YouTube channel</a>.
                </p>
              )}
              <div className="tabs" style={{ marginTop: 14 }}>
                <button className="tab" aria-pressed={mode === "live"} onClick={() => setMode("live")}>Live</button>
                <button className="tab" aria-pressed={mode === "sermon"} onClick={() => setMode("sermon")}>Sermon replay</button>
              </div>
            </div>
            <div>
              <div className="tabs">
                {["All", "Faith", "Purpose", "Prayer", "Service"].map((t) => (
                  <button key={t} className="tab" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
                ))}
              </div>
              <div className="list">
                {shown.map((s) => (
                  <button key={s.id} className="sermon" aria-current={mode === "sermon" && current.id === s.id} onClick={() => { setCurrent(s); setMode("sermon"); }}>
                    <span className="thumb" />
                    <span><strong>{s.title}</strong><small>{s.speaker}, {s.date}</small></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="soft">
        <div className="wrap">
          <h2>Upcoming events</h2><br></br>
          <p className="sub">Mark your calendar and bring a friend.</p>
          <div className="events">
            {EVENTS.map((e) => (
              <div className="ev" key={e.id}>
                <div className="date"><b>{e.day}</b><span>{e.month}</span></div>
                <div>
                  <h3>{e.title}</h3>
                  <p><span className="tag">{e.tag}</span>{e.time}, {e.place}</p>
                </div>
                <button
                  className={"btn sm " + (going[e.id] ? "going" : "dark")}
                  aria-pressed={!!going[e.id]}
                  onClick={() => setGoing((g) => ({ ...g, [e.id]: !g[e.id] }))}
                >
                  {going[e.id] ? "You're going" : "I'm going"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="give" className="give">
        <div className="wrap">
          <h2>Give</h2><br></br>
          <p className="sub">Every gift helps us reach more young people. Choose what you're giving and how.</p>
          <form className="gbox" onSubmit={give}>
            <div>
              <strong>I'm giving a</strong>
              <div className="chips">
                {Object.keys(GIVE_TYPES).map((t) => (
                  <button type="button" key={t} className="chip" aria-pressed={type === t} onClick={() => setType(t)}>{t}</button>
                ))}
              </div>
              <p className="note">{GIVE_TYPES[type]}</p>
              <strong>Amount (KES)</strong>
              <div className="chips">
                {[10, 20, 50, 200, 500, 1000, 5000].map((a) => (
                  <button type="button" key={a} className="chip" aria-pressed={amount === a} onClick={() => setAmount(a)}>{a.toLocaleString()}</button>
                ))}
              </div>
              <label htmlFor="amt">Other amount</label>
              <input id="amt" type="number" min="10" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </div>
            <div>
              <strong>Pay with</strong>
              <div className="chips">
                {["M-Pesa", "Card"].map((m) => (
                  <button type="button" key={m} className="chip" aria-pressed={method === m} onClick={() => setMethod(m)}>{m}</button>
                ))}
              </div>
              {method === "M-Pesa" ? (
                <>
                  <label htmlFor="ph">M-Pesa phone number</label>
                  <input id="ph" required disabled={!PAYMENTS_READY} placeholder="07XX XXX XXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <p className="note">{PAYMENTS_READY ? `Prefer to pay manually? Paybill ${CHURCH.mpesaPaybill}, account: ${type}.` : "M-Pesa giving is coming soon."}</p>
                </>
              ) : (
                <p className="note">Card giving is coming soon.</p>
              )}
              <button className="btn dark" style={{ marginTop: 16, width: "100%" }} disabled={!PAYMENTS_READY || !amount || amount < 10}>
                {PAYMENTS_READY ? `Give ${kes(amount || 0)}` : "Online giving coming soon"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section id="shop">
        <div className="wrap">
          <h2>Shop</h2><br></br>
          <p className="sub">Wear the message. Proceeds support youth ministry.</p>
          <div className="grid">
            {PRODUCTS.map((p) => (
              <div className="prod" key={p.id}>
                <div className="img" style={{ background: p.tone, color: p.ink }}>Y4C</div>
                <div className="b">
                  <strong>{p.name}</strong>
                  <span className="note">{kes(p.price)}</span>
                  <button className="btn sm" onClick={() => { add(p.id); setOpen(true); }}>Add to cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div>
            <a className="brand" href="#top"><Logo /></a>
            <br />{CHURCH.email}
          </div>
          <div>
            <a href={CHURCH.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a href={CHURCH.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={CHURCH.tiktok} target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
      </footer>

      {open && (
        <aside className="drawer" aria-label="Cart">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Your cart</h3>
            <button className="tab" onClick={() => setOpen(false)}>Close</button>
          </div>
          {items.length === 0 && <p className="note">Your cart is empty. Add something from the shop.</p>}
          {items.map((p) => (
            <div className="ci" key={p.id}>
              <span>{p.name}<br /><small className="note">{kes(p.price)}</small></span>
              <span className="qty">
                <button onClick={() => add(p.id, -1)} aria-label="Remove one">−</button> {cart[p.id]} <button onClick={() => add(p.id, 1)} aria-label="Add one">+</button>
              </span>
            </div>
          ))}
          {items.length > 0 && (
            <>
              <p style={{ fontWeight: 700, fontSize: 18 }}>Total: {kes(total)}</p>
              <button className="btn dark" style={{ width: "100%" }} disabled>Checkout coming soon</button>
            </>
          )}
        </aside>
      )}
    </div>
  );
}