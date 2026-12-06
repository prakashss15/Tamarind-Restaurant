import { useState } from "react";
import { BookOpen, Phone, Search } from "lucide-react";
import { motion } from "framer-motion";
import { menuItems } from "./data/menu";
import { business } from "./data/business";
import { food } from "./data/gallery";
import { Photo } from "./Photo";
const categories = ["All", ...new Set(menuItems.map((x) => x.category))];
export function MenuSection({ view }: { view: () => void }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(8);
  const filtered = menuItems.filter(
    (x) =>
      (category === "All" || category === x.category) &&
      x.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section id="menu" className="section wrap">
      <div className="eyebrow">From the kitchen</div>
      <div className="heading-row">
        <div>
          <h2>The menu</h2>
          <p>
            Prices are from the photographed menu. Call for current prices and
            availability.
          </p>
        </div>
        <button className="outline" onClick={view}>
          <BookOpen />
          View full menu
        </button>
      </div>
      <div className="search">
        <Search size={19} />
        <input
          aria-label="Search dishes"
          placeholder="Search dishes"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(8);
          }}
        />
      </div>
      <div className="filters" aria-label="Menu categories">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => {
              setCategory(c);
              setLimit(8);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
      </p>
      <motion.div
        key={category}
        initial={{ opacity: 0.65 }}
        animate={{ opacity: 1 }}
        className="dish-grid"
      >
        {filtered.slice(0, limit).map((x) => (
          <div className="dish" key={x.id}>
            <span className="veg-icon" aria-label="Vegetarian" />
            <div>
              <small>{x.category}</small>
              <h3>{x.name}</h3>
              {food.filter(p => p.label === x.name).map(p => (
                <a key={p.src} className="dish-photo" href="#food-highlights" aria-label={'See representative photograph and credit for '+x.name}>
                  <Photo photo={p} sizes="70px" /> Representative photo
                </a>
              ))}
              {x.portion && <small>{x.portion}</small>}
              {x.description && <p>{x.description}</p>}
            </div>
            {x.price != null && <b>₹{x.price}</b>}
          </div>
        ))}
      </motion.div>
      {!filtered.length && (
        <p>
          No dishes match this search.{" "}
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      <div className="action-row">
        {filtered.length > limit && (
          <button className="outline" onClick={() => setLimit(limit + 16)}>
            Show more dishes
          </button>
        )}
        <a className="text-link" href={business.tel}>
          <Phone size={16} />
          Call for menu
        </a>
      </div>
    </section>
  );
}
