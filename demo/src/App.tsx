import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  CategoryId,
  PLACES,
  THREADS,
  formatKm,
  formatReviews,
  Place,
} from "./data";
import {
  IconBack,
  IconHeart,
  IconHome,
  IconMap,
  IconMe,
  IconMsg,
  IconPin,
  IconSearch,
  IconStar,
} from "./icons";

type Tab = "home" | "map" | "messages" | "me";
type HomeFeed = "nearby" | "following" | "hot" | "deals";
type PlaceTab = "deals" | "dishes" | "reviews";

type Toast = { id: number; text: string };

function nowTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function loadSet(key: string): number[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [placeId, setPlaceId] = useState<number | null>(null);
  const [placeTab, setPlaceTab] = useState<PlaceTab>("deals");
  const [threadId, setThreadId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [homeFeed, setHomeFeed] = useState<HomeFeed>("nearby");
  const [mapFilter, setMapFilter] = useState("Recommended");
  const [selectedPin, setSelectedPin] = useState<number | null>(2);
  const [checkinOpen, setCheckinOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewScore, setReviewScore] = useState(5);
  const [reviewBody, setReviewBody] = useState("");
  const [favorites, setFavorites] = useState<number[]>(() => loadSet("minale-favs"));
  const [checkins, setCheckins] = useState<number[]>(() => loadSet("minale-checkins"));
  const [coupons, setCoupons] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("minale-coupons") || "[]");
    } catch {
      return [];
    }
  });
  const [helpful, setHelpful] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("minale-helpful") || "[]");
    } catch {
      return [];
    }
  });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [clock, setClock] = useState(nowTime);

  useEffect(() => {
    const t = setInterval(() => setClock(nowTime()), 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    localStorage.setItem("minale-favs", JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    localStorage.setItem("minale-checkins", JSON.stringify(checkins));
  }, [checkins]);
  useEffect(() => {
    localStorage.setItem("minale-coupons", JSON.stringify(coupons));
  }, [coupons]);
  useEffect(() => {
    localStorage.setItem("minale-helpful", JSON.stringify(helpful));
  }, [helpful]);

  const toast = (text: string) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLACES.filter((p) => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.dishes.some((d) => d.toLowerCase().includes(q)) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const mapPlaces = useMemo(() => {
    if (mapFilter === "Food" || mapFilter === "Recommended") return filtered;
    if (mapFilter === "Coffee") return filtered.filter((p) => p.category === "cafes");
    if (mapFilter === "Bars") return filtered.filter((p) => p.category === "modern");
    if (mapFilter === "Fun") return filtered.filter((p) => p.mustTry);
    return filtered;
  }, [filtered, mapFilter]);

  const openPlace = (id: number) => {
    setPlaceId(id);
    setPlaceTab("deals");
    setThreadId(null);
    setCheckinOpen(false);
    setReviewOpen(false);
  };

  const goTab = (next: Tab) => {
    setTab(next);
    setPlaceId(null);
    setThreadId(null);
    setCheckinOpen(false);
    setReviewOpen(false);
  };

  const place = PLACES.find((p) => p.id === placeId) ?? null;
  const thread = THREADS.find((t) => t.id === threadId) ?? null;

  const toggleFav = (id: number) => {
    setFavorites((f) => {
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      toast(next.includes(id) ? "Saved to Favorites" : "Removed from Favorites");
      return next;
    });
  };

  const doCheckin = (p: Place) => {
    if (!checkins.includes(p.id)) setCheckins((c) => [...c, p.id]);
    setCheckinOpen(false);
    toast(`Checked in at ${p.name}`);
  };

  const buyDeal = (title: string) => {
    setCoupons((c) => (c.includes(title) ? c : [...c, title]));
    toast("Voucher saved to Coupons");
  };

  const submitReview = (e: FormEvent) => {
    e.preventDefault();
    setReviewOpen(false);
    setReviewBody("");
    toast("Review posted (sample demo)");
  };

  return (
    <div className="stage">
      <div className="phone">
        {place ? (
          <PlaceScreen
            clock={clock}
            place={place}
            placeTab={placeTab}
            setPlaceTab={setPlaceTab}
            favorited={favorites.includes(place.id)}
            onBack={() => setPlaceId(null)}
            onFav={() => toggleFav(place.id)}
            onCheckin={() => doCheckin(place)}
            onReview={() => setReviewOpen(true)}
            onBuy={buyDeal}
            onToast={toast}
            helpful={helpful}
            setHelpful={setHelpful}
          />
        ) : thread ? (
          <ThreadScreen clock={clock} thread={thread} onBack={() => setThreadId(null)} />
        ) : tab === "home" ? (
          <HomeScreen
            clock={clock}
            search={search}
            setSearch={setSearch}
            onSearch={() => setQuery(search)}
            category={category}
            setCategory={setCategory}
            homeFeed={homeFeed}
            setHomeFeed={setHomeFeed}
            places={filtered}
            onOpen={openPlace}
            onCheckinChip={() => setCheckinOpen(true)}
          />
        ) : tab === "map" ? (
          <MapScreen
            clock={clock}
            search={search}
            setSearch={setSearch}
            onSearch={() => setQuery(search)}
            mapFilter={mapFilter}
            setMapFilter={setMapFilter}
            places={mapPlaces}
            selectedPin={selectedPin}
            setSelectedPin={setSelectedPin}
            onOpen={openPlace}
          />
        ) : tab === "messages" ? (
          <MessagesScreen clock={clock} onOpen={setThreadId} />
        ) : (
          <MeScreen
            clock={clock}
            favorites={favorites}
            checkins={checkins}
            coupons={coupons}
            onOpen={openPlace}
          />
        )}

        {!place && !thread && !reviewOpen && (
          <nav className="nav" aria-label="Primary">
            <NavBtn active={tab === "home"} label="Home" onClick={() => goTab("home")}>
              <IconHome />
            </NavBtn>
            <NavBtn active={tab === "map"} label="Map" onClick={() => goTab("map")}>
              <IconMap />
            </NavBtn>
            <button className="checkin-wrap" onClick={() => setCheckinOpen(true)}>
              <span className="checkin-btn">
                <IconPin />
              </span>
              Check-in
            </button>
            <NavBtn
              active={tab === "messages"}
              label="Messages"
              onClick={() => goTab("messages")}
            >
              <IconMsg />
            </NavBtn>
            <NavBtn active={tab === "me"} label="Me" onClick={() => goTab("me")}>
              <IconMe />
            </NavBtn>
          </nav>
        )}

        {checkinOpen && (
          <div className="sheet-full" onClick={() => setCheckinOpen(false)}>
            <div className="sheet-card" onClick={(e) => e.stopPropagation()}>
              <div className="handle" />
              <div className="h-row">
                <h2 style={{ margin: 0 }}>Check in nearby</h2>
                <button className="chip" onClick={() => setCheckinOpen(false)}>
                  Close
                </button>
              </div>
              <p className="sample">Sample demo — location is simulated in Bole.</p>
              {PLACES.slice(0, 4).map((p) => (
                <button key={p.id} className="row" onClick={() => doCheckin(p)}>
                  <img src={p.cover} alt="" />
                  <div className="info">
                    <h3>{p.name}</h3>
                    <p>
                      {p.area} · {formatKm(p.distanceKm)}
                    </p>
                    <div className="tag">Tap to check in</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {reviewOpen && place && (
          <div className="sheet-full" onClick={() => setReviewOpen(false)}>
            <form className="sheet-card" onClick={(e) => e.stopPropagation()} onSubmit={submitReview}>
              <div className="handle" />
              <div className="h-row">
                <h2 style={{ margin: 0 }}>Review {place.name}</h2>
                <button type="button" className="chip" onClick={() => setReviewOpen(false)}>
                  Close
                </button>
              </div>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={n <= reviewScore ? "on" : ""}
                    onClick={() => setReviewScore(n)}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                value={reviewBody}
                onChange={(e) => setReviewBody(e.target.value)}
                placeholder="How was the food, service, and payment?"
              />
              <button
                className="search"
                style={{ marginTop: 12, justifyContent: "center", background: "var(--brand)", color: "#fff", padding: 12 }}
                type="submit"
              >
                Post review
              </button>
            </form>
          </div>
        )}

        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function NavBtn({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className={`nav-item ${active ? "on" : ""}`} onClick={onClick}>
      {children}
      {label}
    </button>
  );
}

function Status({ clock, right = "Addis Ababa" }: { clock: string; right?: string }) {
  return (
    <div className="status">
      <span>{clock}</span>
      <span>{right}</span>
    </div>
  );
}

function HomeScreen({
  clock,
  search,
  setSearch,
  onSearch,
  category,
  setCategory,
  homeFeed,
  setHomeFeed,
  places,
  onOpen,
  onCheckinChip,
}: {
  clock: string;
  search: string;
  setSearch: (v: string) => void;
  onSearch: () => void;
  category: CategoryId | null;
  setCategory: (c: CategoryId | null) => void;
  homeFeed: HomeFeed;
  setHomeFeed: (t: HomeFeed) => void;
  places: Place[];
  onOpen: (id: number) => void;
  onCheckinChip: () => void;
}) {
  const feed =
    homeFeed === "hot"
      ? [...places].sort((a, b) => b.reviews - a.reviews)
      : homeFeed === "deals"
        ? places.filter((p) => p.deals.length)
        : homeFeed === "following"
          ? []
          : places;

  return (
    <section className="screen">
      <Status clock={clock} />
      <div className="pad">
        <div className="h-row">
          <button className="city">
            Addis Ababa <span style={{ color: "var(--ink-3)" }}>▾</span>
          </button>
          <button className="chip brand" onClick={onCheckinChip}>
            Daily check-in
          </button>
        </div>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <span style={{ color: "var(--ink-3)" }}>
            <IconSearch />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search food, cafes, salons…"
          />
          <button type="submit">Search</button>
        </form>
        <div className="tabs">
          {(
            [
              ["nearby", "Nearby"],
              ["following", "Following"],
              ["hot", "Hot lists"],
              ["deals", "Deals"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} className={homeFeed === id ? "on" : ""} onClick={() => setHomeFeed(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="scroll">
        <div className="cats">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`cat ${category === c.id ? "on" : ""}`}
              onClick={() => setCategory(category === c.id ? null : c.id)}
            >
              <span className="bubble">{c.letter}</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
        <div className="promos">
          <button className="promo peach" onClick={() => setHomeFeed("hot")}>
            <b>Must-try list</b>
            <p>Top tibs near Bole</p>
            <small>#2 · 1.4 km</small>
          </button>
          <button className="promo green" onClick={() => onOpen(4)}>
            <b>Free trials</b>
            <p>Macchiato set · ETB 0</p>
            <small>1.1 km away</small>
          </button>
        </div>
        <div className="section-h">
          <h2>{homeFeed === "deals" ? "Deals nearby" : "Discover nearby"}</h2>
          <button type="button">See all</button>
        </div>
        {feed.length === 0 ? (
          <div className="empty">Follow reviewers to fill this tab. Try Nearby for now.</div>
        ) : (
          <div className="grid">
            {feed.map((p) => (
              <button key={p.id} className="card" onClick={() => onOpen(p.id)}>
                <img src={p.cover} alt="" />
                <h3>{p.name}</h3>
                <div className="meta">
                  <IconStar />
                  <b>{p.rating.toFixed(1)}</b>
                  <span>({formatReviews(p.reviews)})</span>
                </div>
                <p className="dist">
                  {p.area} · {formatKm(p.distanceKm)}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function MapScreen({
  clock,
  search,
  setSearch,
  onSearch,
  mapFilter,
  setMapFilter,
  places,
  selectedPin,
  setSelectedPin,
  onOpen,
}: {
  clock: string;
  search: string;
  setSearch: (v: string) => void;
  onSearch: () => void;
  mapFilter: string;
  setMapFilter: (v: string) => void;
  places: Place[];
  selectedPin: number | null;
  setSelectedPin: (id: number | null) => void;
  onOpen: (id: number) => void;
}) {
  const selected = places.find((p) => p.id === selectedPin) ?? places[0];
  const listed = selected
    ? [selected, ...places.filter((p) => p.id !== selected.id)].slice(0, 3)
    : places.slice(0, 3);
  return (
    <section className="screen">
      <Status clock={clock} />
      <div className="pad" style={{ paddingBottom: 10 }}>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <span style={{ color: "var(--ink-3)" }}>
            <IconSearch />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search places, food, attractions…"
          />
        </form>
        <div className="pills" style={{ paddingTop: 10 }}>
          {["Recommended", "Food", "Coffee", "Bars", "Fun"].map((f) => (
            <button key={f} className={`pill ${mapFilter === f ? "on" : ""}`} onClick={() => setMapFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="map-canvas">
        <div className="user-dot" />
        {places.map((p) => (
          <button
            key={p.id}
            className={`pin ${p.mustTry ? "hot" : p.category === "cafes" ? "" : "green"} ${
              selected?.id === p.id ? "on" : ""
            }`}
            style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
            onClick={() => setSelectedPin(p.id)}
          >
            {p.mustTry
              ? `Must-try · ${p.name.split(" ")[0]}`
              : `${p.rating}  ${p.name.split(" ")[0]}`}
          </button>
        ))}
      </div>
      {selected && (
        <div className="sheet">
          <div className="handle" />
          <div className="pills">
            <span className="pill">Nearby ▾</span>
            <span className="pill on">4.5+</span>
            <span className="pill">Open now</span>
          </div>
          {listed.map((p) => (
            <button key={p.id} className="row" onClick={() => onOpen(p.id)}>
              <img src={p.cover} alt="" />
              <div className="info">
                <h3>{p.name}</h3>
                <div className="meta">
                  <IconStar />
                  <b>{p.rating.toFixed(1)}</b>
                  <span>{formatReviews(p.reviews)} reviews</span>
                </div>
                <p>
                  {p.categoryLabel} · {p.area} · ETB {p.price}/person
                </p>
                <div className="tag">{p.payments.join(" · ")}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function PlaceScreen({
  clock,
  place,
  placeTab,
  setPlaceTab,
  favorited,
  onBack,
  onFav,
  onCheckin,
  onReview,
  onBuy,
  onToast,
  helpful,
  setHelpful,
}: {
  clock: string;
  place: Place;
  placeTab: PlaceTab;
  setPlaceTab: (t: PlaceTab) => void;
  favorited: boolean;
  onBack: () => void;
  onFav: () => void;
  onCheckin: () => void;
  onReview: () => void;
  onBuy: (title: string) => void;
  onToast: (t: string) => void;
  helpful: string[];
  setHelpful: (v: string[]) => void;
}) {
  return (
    <section className="screen">
      <div className="hero" style={{ backgroundImage: `url(${place.cover})` }}>
        <Status clock={clock} right="MinAle" />
        <div className="hero-actions">
          <button className="ghost" onClick={onBack} aria-label="Back">
            <IconBack />
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="ghost" onClick={onFav}>
              Save
            </button>
            <button className="ghost" onClick={() => onToast("Share link copied (demo)")}>
              Share
            </button>
          </div>
        </div>
        <div className="hero-chips">
          <span className="chip">Photos</span>
          <span className="chip dim">Dishes</span>
          <span className="chip dim">Ambience</span>
        </div>
      </div>
      <div className="scroll">
        <div className="pad">
          <h1 className="title">{place.name}</h1>
          <div className="meta">
            <IconStar />
            <b style={{ fontSize: 16 }}>{place.rating.toFixed(1)}</b>
            <span>
              {place.reviews} reviews · ETB {place.price}/person
            </span>
          </div>
          {place.taste > 0 && (
            <p className="dist">
              Taste {place.taste} · Environment {place.environment} · Service {place.service}
            </p>
          )}
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            {place.rankLabel && <span className="chip brand">{place.rankLabel}</span>}
            <span className="chip">{place.payments.join(" · ")}</span>
          </div>
          <p className="tag">
            {place.hours} · {formatKm(place.distanceKm)} · {place.landmark}
          </p>
          <div className="actions-3">
            <button onClick={() => onToast("Opening Ride (demo)")}>Ride</button>
            <button onClick={() => onToast(`Calling ${place.name} (demo)`)}>Call</button>
            <button className="primary" onClick={() => onToast("Table request sent (demo)")}>
              Book
            </button>
          </div>
          <div className="tabs">
            {(["deals", "dishes", "reviews"] as const).map((t) => (
              <button key={t} className={placeTab === t ? "on" : ""} onClick={() => setPlaceTab(t)}>
                {t === "reviews" ? `Reviews (${place.reviews})` : t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          {placeTab === "deals" &&
            place.deals.map((d) => (
              <div key={d.id} className="deal" style={{ marginTop: 10 }}>
                <img src={d.photo} alt="" />
                <div style={{ flex: 1 }}>
                  <b>{d.title}</b>
                  <div className="price">
                    ETB {d.price} {d.was ? `was ${d.was}` : ""}
                  </div>
                  <small style={{ color: "var(--ink-3)" }}>{d.note}</small>
                </div>
                <button className="buy" onClick={() => onBuy(d.title)}>
                  Buy
                </button>
              </div>
            ))}
          {placeTab === "dishes" && (
            <div style={{ padding: "12px 0 24px" }}>
              {place.dishes.length === 0 ? (
                <p className="empty">No dish list yet for this place.</p>
              ) : (
                place.dishes.map((d) => (
                  <div key={d} className="panel" style={{ marginBottom: 8 }}>
                    {d}
                  </div>
                ))
              )}
            </div>
          )}
          {placeTab === "reviews" &&
            place.reviewsList.map((r) => (
              <article key={r.id} className="review">
                <div className="review-h">
                  <div className="avatar" />
                  <div style={{ flex: 1 }}>
                    <b>{r.user}</b>
                    <br />
                    <small>{r.level}</small>
                  </div>
                  <b style={{ color: "var(--brand)" }}>{r.score}</b>
                </div>
                <p>{r.body}</p>
                <div className="photos">
                  {r.photos.map((src) => (
                    <img key={src} src={src} alt="" />
                  ))}
                </div>
                <button
                  className="sample"
                  style={{ marginTop: 8 }}
                  onClick={() =>
                    setHelpful(
                      helpful.includes(r.id)
                        ? helpful.filter((x) => x !== r.id)
                        : [...helpful, r.id],
                    )
                  }
                >
                  Helpful · {r.helpful + (helpful.includes(r.id) ? 1 : 0)}
                </button>
              </article>
            ))}
        </div>
      </div>
      <div className="sticky">
        <button onClick={onFav} style={{ color: favorited ? "var(--brand)" : undefined }}>
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
            <IconHeart filled={favorited} /> Favorite
          </span>
        </button>
        <button className="accent" onClick={onCheckin}>
          Check-in
        </button>
        <button onClick={onReview}>Write review</button>
      </div>
    </section>
  );
}

function MessagesScreen({
  clock,
  onOpen,
}: {
  clock: string;
  onOpen: (id: string) => void;
}) {
  return (
    <section className="screen">
      <Status clock={clock} right="MinAle" />
      <div className="pad h-row">
        <h1 style={{ margin: 0, fontSize: 22 }}>Messages (3)</h1>
        <span style={{ color: "var(--brand)", fontWeight: 600, fontSize: 13 }}>Add</span>
      </div>
      <div className="banner">Turn on notifications for order and chat updates</div>
      <div className="social">
        {["Likes", "Comments", "Followers"].map((label) => (
          <button key={label}>
            <span className="bubble-lg">{label[0]}</span>
            {label}
          </button>
        ))}
      </div>
      <div className="scroll pad">
        {THREADS.map((t) => (
          <button key={t.id} className="msg" onClick={() => onOpen(t.id)}>
            <div className="avatar" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="h-row">
                <b>{t.name}</b>
                <span className="sample">{t.time}</span>
              </div>
              <p className="dist" style={{ marginTop: 4 }}>
                {t.preview}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function ThreadScreen({
  clock,
  thread,
  onBack,
}: {
  clock: string;
  thread: (typeof THREADS)[number];
  onBack: () => void;
}) {
  return (
    <section className="screen">
      <Status clock={clock} right="MinAle" />
      <div className="pad h-row" style={{ paddingBottom: 8 }}>
        <button onClick={onBack} aria-label="Back">
          <IconBack />
        </button>
        <b>{thread.name}</b>
        <span />
      </div>
      <div className="scroll pad">
        {thread.messages.map((m, i) => (
          <div key={i} className={`bubble-chat ${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>
    </section>
  );
}

function MeScreen({
  clock,
  favorites,
  checkins,
  coupons,
  onOpen,
}: {
  clock: string;
  favorites: number[];
  checkins: number[];
  coupons: string[];
  onOpen: (id: number) => void;
}) {
  const [panel, setPanel] = useState<
    "none" | "fav" | "check" | "coupons" | "orders" | "pending"
  >("none");
  const favPlaces = PLACES.filter((p) => favorites.includes(p.id));
  const checkPlaces = PLACES.filter((p) => checkins.includes(p.id));

  return (
    <section className="screen">
      <Status clock={clock} right="MinAle" />
      <div className="me-head">
        <div className="h-row">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div className="avatar" style={{ width: 56, height: 56 }} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>Hi, Explorer</div>
              <div className="sample">124 followers · 38 following · 56 likes</div>
            </div>
          </div>
          <span className="sample">Settings</span>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          <span className="chip brand">Lv3 Explorer</span>
          <span className="chip">5 badges</span>
          <span className="chip" style={{ background: "#edfaf1", color: "var(--green)" }}>
            Gold member
          </span>
        </div>
        <div className="stats">
          <button className="stat" onClick={() => setPanel("check")}>
            <small>Check-ins</small>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{12 + checkins.length}</div>
          </button>
          <button className="stat" onClick={() => setPanel("fav")}>
            <small>Favorites</small>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{favorites.length}</div>
          </button>
          <div className="stat">
            <small>Taste profile</small>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Ready</div>
          </div>
        </div>
      </div>
      <div className="scroll tools">
        <div className="panel">
          <b>Your reviews</b>
          <p className="dist">1.2k views · Helped 86 people (+6 this week)</p>
        </div>
        <div className="tool-grid">
          {[
            ["O", "Orders", "orders"],
            ["F", "Favorites", "fav"],
            ["P", "Pending", "pending"],
            ["C", "Coupons", "coupons"],
          ].map(([letter, label, key]) => (
            <button
              key={label}
              className="tool"
              onClick={() => setPanel(key as typeof panel)}
            >
              <span className="bubble">{letter}</span>
              {label}
            </button>
          ))}
        </div>
        <div className="cta">
          <span>Post your first note from Bole</span>
          <button onClick={() => onOpen(2)}>Post</button>
        </div>
        {panel === "orders" && (
          <div className="panel">
            <b>Orders</b>
            <p className="dist">No live orders yet. Bought deals appear under Coupons in this demo.</p>
          </div>
        )}
        {panel === "pending" && (
          <div className="panel">
            <b>Pending reviews</b>
            <p className="dist">After a check-in, write a review from the place page.</p>
            {checkPlaces.slice(0, 3).map((p) => (
              <button key={p.id} className="row" onClick={() => onOpen(p.id)}>
                <img src={p.cover} alt="" />
                <div className="info">
                  <h3>{p.name}</h3>
                  <p>Tap to write a review</p>
                </div>
              </button>
            ))}
          </div>
        )}
        {panel === "fav" && (
          <div className="panel">
            <b>Favorites</b>
            {favPlaces.length === 0 ? (
              <p className="dist">Save a place from its detail page.</p>
            ) : (
              favPlaces.map((p) => (
                <button key={p.id} className="row" onClick={() => onOpen(p.id)}>
                  <img src={p.cover} alt="" />
                  <div className="info">
                    <h3>{p.name}</h3>
                    <p>{p.area}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
        {panel === "check" && (
          <div className="panel">
            <b>Footprints</b>
            {checkPlaces.length === 0 ? (
              <p className="dist">Check in from the orange button.</p>
            ) : (
              checkPlaces.map((p) => (
                <button key={p.id} className="row" onClick={() => onOpen(p.id)}>
                  <img src={p.cover} alt="" />
                  <div className="info">
                    <h3>{p.name}</h3>
                    <p>{p.area}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
        {panel === "coupons" && (
          <div className="panel">
            <b>Coupons</b>
            {coupons.length === 0 ? (
              <p className="dist">Buy a deal on a place page.</p>
            ) : (
              coupons.map((c) => (
                <p key={c} className="dist">
                  {c}
                </p>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
