import { useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  Phone,
  MapPin,
  BookOpen,
  Navigation,
  Menu,
  X,
  Leaf,
  Armchair,
  TreeDeciduous,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Images,
  MessageCircle,
  ChevronUp,
} from "lucide-react";
import { business as b } from "./data/business";
import {
  exterior,
  daylight,
  dining,
  garden,
  mural,
  menuPhotos,
  gallery,
  food,
} from "./data/gallery";
import { Photo } from "./Photo";
import { MenuSection } from "./MenuSection";
import { Viewer, type Selection } from "./Viewer";

const links = ["Home", "About", "Menu", "Gallery", "Reviews", "Contact"];
const slides = [exterior, mural, garden];
const goMaps = { href: b.maps, target: "_blank", rel: "noopener noreferrer" };
function Brand() {
  return (
    <a href="#home" className="brand" aria-label="The Tamarind Pure Veg home">
      <img src="/images/branding/tamarind-sprig.svg" alt="" />
      <span>
        The Tamarind<small>PURE VEG</small>
      </span>
    </a>
  );
}
function App() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("Home"),
    [solid, setSolid] = useState(false);
  const [slide, setSlide] = useState(0),
    [filter, setFilter] = useState("All"),
    [selection, setSelection] = useState<Selection | null>(null);
  const [copy, setCopy] = useState("");
  useEffect(() => {
    function scroll() {
      setSolid(window.scrollY > 40);
      let current = "Home";
      for (const name of links) {
        const el = document.getElementById(name.toLowerCase());
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35)
          current = name;
      }
      setActive(current);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  const visible = gallery.filter(
    (x) => filter === "All" || x.category === filter,
  );
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(b.address);
      setCopy("Address copied");
    } catch {
      setCopy(b.address);
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={solid || open ? "solid" : ""}>
        <div className="nav-shell">
          <Brand />
          <nav
            id="primary-nav"
            aria-label="Main navigation"
            className={open ? "opened" : ""}
          >
            {links.map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                aria-current={active === n ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a href={b.tel} className="call">
            <Phone size={16} />
            Call now
          </a>
          <button
            className="hamb"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home">
          <Photo photo={slides[slide]} eager className="hero-photo" />
          <div className="shade" />
          <div className="wrap hero-body">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="hero-kicker">
                <span />
                CHIKKODI, KARNATAKA
              </div>
              <h1>
                The Tamarind<span>Pure Veg</span>
              </h1>
              <p>
                Vegetarian dining on Nipani-Mahalingpur Road,
                <br className="wide" /> from the warm dining room to the garden
                tables.
              </p>
              <div className="action-row">
                <a href="#menu" className="primary">
                  <BookOpen />
                  Explore menu
                </a>
                <a {...goMaps} className="glass">
                  <Navigation />
                  Get directions
                </a>
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom wrap">
            <span>
              <span className="photo-line" />
              {slides[slide].label}
            </span>
            <div className="slide-controls">
              <button
                aria-label="Previous restaurant view"
                onClick={() => setSlide((slide + 2) % 3)}
              >
                <ChevronLeft />
              </button>
              <span>{slide + 1} / 3</span>
              <button
                aria-label="Next restaurant view"
                onClick={() => setSlide((slide + 1) % 3)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>
        <div className="strip">
          <div className="wrap strip-inner">
            {[
              [Leaf, "100% pure vegetarian"],
              [Armchair, "Indoor dining"],
              [TreeDeciduous, "Garden seating"],
              [MapPin, "Chikkodi, Karnataka"],
            ].map(([Icon, label]) => {
              const Symbol = Icon as typeof Leaf;
              return (
                <span key={String(label)}>
                  <Symbol />
                  {String(label)}
                </span>
              );
            })}
          </div>
        </div>
        <section className="wrap section about" id="about">
          <motion.div
            className="about-img"
            initial={{ opacity: 0.75 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Photo photo={mural} sizes="(max-width: 700px) 95vw, 44vw" />
          </motion.div>
          <div>
            <div className="eyebrow">About The Tamarind</div>
            <h2>
              A table in
              <br />
              <em>Chikkodi.</em>
            </h2>
            <p>
              Step through the glass entrance into a dining room of dark wood,
              warm lights and white folk-art motifs. Outside, rows of tables sit
              beneath the open sky.
            </p>
            <p>
              Our printed menu ranges from paneer preparations to rice and
              noodles. Browse it before you pull up a chair.
            </p>
            <a className="text-link" href="#gallery">
              <Images size={17} />
              See the restaurant
            </a>
          </div>
        </section>
        <div className="menu-bg">
          <MenuSection
            view={() => setSelection({ items: menuPhotos, index: 0 })}
          />
        </div>
        {food.length > 0 && (
          <section className="wrap section" id="food-highlights">
            <div className="eyebrow">Food highlights</div>
            <h2>On the menu</h2>
            <div className="highlights">
              {food.map((p) => (
                <figure key={p.src}>
                  <Photo photo={p} sizes="(max-width: 700px) 91vw, 30vw" />
                  <figcaption>
                    {p.label}
                    <small>Representative food photograph</small>
                    <small className="credits">Adapted from <a href={p.source}>{p.author}</a> · <a href={p.licenseUrl}>{p.license}</a></small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        <section className="experience">
          <Photo photo={garden} sizes="100vw" />
          <div className="wrap">
            <div className="eyebrow">The dining experience</div>
            <h2>Out in the garden</h2>
            <p>
              Long rows of tables, an open sky and warm light along the garden
              wall.
            </p>
          </div>
        </section>
        <section className="wrap section" id="gallery">
          <div className="eyebrow">Restaurant gallery</div>
          <h2>Around The Tamarind</h2>
          <div className="filters">
            {["All", ...new Set(gallery.map((p) => p.category))].map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="gallery">
            {visible.map((p, i) => (
              <button
                key={p.src}
                aria-label={"View " + p.label}
                onClick={() => setSelection({ items: visible, index: i })}
              >
                <Photo photo={p} sizes="(max-width: 600px) 90vw,32vw" />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </section>
        <section id="reviews" className="reviews">
          <div className="wrap heading-row">
            <div>
              <div className="eyebrow">
                <MessageCircle size={16} />
                Guest reviews
              </div>
              <h2>From our guests</h2>
              <p>
                Read diners’ recent experiences on the restaurant’s Google Maps
                listing.
              </p>
            </div>
            <a {...goMaps} className="outline">
              Read reviews on Google
            </a>
          </div>
        </section>
        <section id="contact" className="section wrap contact">
          <div>
            <div className="eyebrow">Contact & location</div>
            <h2>Visit The Tamarind</h2>
            <address>
              <MapPin />
              {b.address}
            </address>
            <button className="text-link" onClick={copyAddress}>
              {copy === "Address copied" ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}
              Copy address
            </button>
            <span role="status" className="copy">
              {copy}
            </span>
            <p>
              <a href={b.tel}>{b.phone}</a>
              <br />
              {b.hours}
            </p>
            <div className="action-row">
              <a {...goMaps} className="primary">
                <Navigation />
                Get directions
              </a>
              <a href={b.tel} className="outline">
                <Phone />
                Call now
              </a>
            </div>
          </div>
          <div className="contact-photo">
            <Photo photo={daylight} sizes="(max-width:700px) 94vw,42vw" />
          </div>
        </section>
        <section className="closing">
          <Photo photo={dining} />
          <div>
            <h2>Join us at the table.</h2>
            <div className="action-row">
              <a className="primary" href={b.tel}>
                <Phone />
                Call now
              </a>
              <a className="glass" {...goMaps}>
                <Navigation />
                Get directions
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <Brand />
              <p>Pure vegetarian dining in Chikkodi.</p>
            </div>
            <nav aria-label="Footer navigation">
              {links.map((n) => (
                <a key={n} href={"#" + n.toLowerCase()}>
                  {n}
                </a>
              ))}
            </nav>
            <div>
              <a href={b.tel}>{b.phone}</a>
              <p>{b.address}</p>
              <a {...goMaps}>Google Maps</a>
            </div>
          </div>
          <div className="foot-bottom">
            © {new Date().getFullYear()} {b.name}
            <a href="#home">
              <ChevronUp size={16} />
              Back to top
            </a>
          </div>
        </div>
      </footer>
      <nav className="mobile-bar" aria-label="Quick actions">
        <a href={b.tel}>
          <Phone />
          Call
        </a>
        <a href="#menu">
          <BookOpen />
          Menu
        </a>
        <a {...goMaps}>
          <Navigation />
          Directions
        </a>
      </nav>
      {selection && (
        <Viewer selection={selection} close={() => setSelection(null)} />
      )}
    </MotionConfig>
  );
}
export default App;
