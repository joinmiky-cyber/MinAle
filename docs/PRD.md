# MinAle Product Requirements Document (PRD)

**Working title:** MinAle — Ethiopia’s local food & business discovery platform  
**Inspired by:** Dianping (大众点评) discovery, reviews, map, deals, and social loops  
**Status:** Draft v1  
**Date:** 2026-12-15 (Asia/Shanghai)  
**Stack baseline:** Next.js + Django REST + Supabase (existing MinAle MVP)

---

## 1. Vision

Help people in Ethiopian cities discover trustworthy places to eat, drink, shop, and get services — then share real experiences so the next person can decide faster.

MinAle should feel like a **hyper-local guide + social proof engine**, not a generic directory. Dianping’s strength is the loop: **discover nearby → evaluate with reviews & deals → visit → check in / review → earn status → discover again**. MinAle adapts that loop to Ethiopian context (cities, categories, languages, mobile money, data costs).

---

## 2. Problem

Finding a good café, traditional restaurant, salon, gym, or service in Addis Ababa (and later other cities) still relies on WhatsApp tips, Instagram posts, and word of mouth. That content is:

- Hard to search by **neighborhood, distance, price, and open-now**
- Weak on **trust** (no verified visits, no helpful voting, inconsistent ratings)
- Fragmented across apps with **no shared local ranking** (“must-try” lists, category hot lists)
- Missing **merchant offers** that convert discovery into a visit (vouchers, set menus)

Existing MinAle MVP already supports curated place listings, multi-dimension reviews, photos, and scout submission. It does **not** yet deliver Dianping-class discovery (map, feed, deals, check-in, messaging, gamified profiles).

---

## 3. Goals

### Product goals
1. Make “what’s good near me?” answerable in under 60 seconds for food and core local services.
2. Grow a trusted review corpus with photos, helpful votes, and visit signals.
3. Give merchants a reason to claim listings and publish offers (Telebirr / M-Pesa friendly).
4. Build a contributor culture (scouts + everyday reviewers) with levels and recognition.

### Business goals
- Become the default local discovery app for at least one launch city (start: **Addis Ababa**).
- Activate supply (places + deals) and demand (reviews + visits) in parallel.
- Create monetization paths via featured placement, deals take-rate, and merchant tools (post-MVP).

### Non-goals (v1)
- Full food delivery marketplace (partner later; do not rebuild Meituan Waimai).
- National coverage on day one.
- Live streaming / short-video social network as a primary surface.
- Complex inventory POS for restaurants.

---

## 4. Target users & personas

| Persona | Who | Primary jobs | Success look |
| --- | --- | --- | --- |
| **Explorer** | Urban consumer (student, young professional, family) | Find places nearby; compare ratings/price; redeem deals | Picks a spot confidently without asking a group chat |
| **Contributor** | Power reviewer / scout | Check in, post notes/reviews, surface new places | Earns level, helpful votes, badges |
| **Merchant** | Café / restaurant / salon / service owner | Claim listing, reply to reviews, sell vouchers | Sees visits and deal redemptions |
| **Moderator / Admin** | Ops | Approve listings, fight fake reviews, curate lists | Trustworthy catalog |

Primary journey for this PRD: **Explorer → visit → Contributor loop**. Merchant journey is secondary for MVP+1.

---

## 5. Ethiopia localization principles

| Dimension | Dianping pattern | MinAle adaptation |
| --- | --- | --- |
| Geography | City + district + subway exits | City → subcity/woreda → landmark (“near Bole Atlas”, “Mexico Square”) |
| Categories | Dense verticals (food, leisure, medical…) | Start with food + high-frequency services already seeded (cafés, traditional/modern restaurants, gyms, salons, hotels, pharmacies, supermarkets); expand nightlife, coffee ceremonies, injera spots, juice bars |
| Payments | Platform coupons + Alipay/WeChat | **Telebirr, M-Pesa, CBE Birr, cash, cards** as first-class tags; vouchers redeemable offline with QR |
| Connectivity | Rich media assumed | Compressed images (~200KB already), optional low-data mode, offline-friendly place cards |
| Language | Chinese-first | **Amharic + English** UI; bilingual place names where available |
| Navigation | Taxi + metro | Walking distance + **ride-hailing deep links** (Ride / local taxi) |
| Trust | Verified Dianping spend | Check-in geo fence + optional receipt/deal redemption as “Verified visit” |

---

## 6. Product pillars (from Dianping screenshots)

1. **Home discovery** — location, search, category grid, rankings, free trials / promos, UGC feed  
2. **Map discovery** — POI pins with ratings, category filters, bottom sheet list  
3. **Category & search results** — filters (nearby, open now, rating, deals), dense listing cards  
4. **Business detail** — media, multi-score ratings, amenities, location actions, deals, reviews  
5. **Deals / vouchers** — set meals, single items, price anchoring, trust guarantees  
6. **Reviews** — filters/tags, photos, helpful, verified consumption, merchant updates  
7. **Messages** — social notifications + merchant chats  
8. **Profile** — levels, badges, footprints, favorites, pending reviews, rewards  

MinAle navigation target (mobile-first web / later app):

`Home | Map | Check-in | Messages | Me`

---

## 7. User journeys (summary)

Full visual journey lives on the Miro board (companion deliverable). Narrative loops:

### 7.1 Core discovery → visit → review
1. Open Home with city set (Addis Ababa).  
2. Browse category (e.g. Traditional Restaurants) or search “tibs Bole”.  
3. Optionally switch to **Map**, filter Coffee / Food, scan pins + list.  
4. Open place detail: score, price/person, distance, hours, payment methods, deals.  
5. Navigate / call / buy voucher → visit.  
6. **Check-in** at venue → **Write review** with photos → earn XP / pending review cleared.  
7. Later: likes, comments, helpful votes land in **Messages**; profile shows footprints & level.

### 7.2 Deal conversion
1. From Home promo or place Deals tab, claim voucher / buy set meal.  
2. Pay with Telebirr or pay at store with QR voucher.  
3. After visit, platform prompts review (“Pending reviews”).

### 7.3 Scout supply loop (existing strength)
1. Scout submits place (pending) → Admin approves → appears in discovery.  
2. Community reviews densify ranking signals.

---

## 8. Functional requirements

### 8.1 MVP (ship next)
Build on current MinAle; prioritize the Dianping loop without full commerce depth.

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| P0-1 | City + area location picker | P0 | Start Addis; store lat/lng on session |
| P0-2 | Home: search, categories, ranked lists, place cards with distance | P0 | Distance needs lat/lng on places |
| P0-3 | Map view with pins (rating + category), recenter, list sheet | P0 | Use existing Place lat/lng |
| P0-4 | Filters: nearby radius, open now, rating ≥ X, category, sort | P0 | Hours JSON already exists |
| P0-5 | Place detail: multi-score (taste/env/service or current dimensions), amenities, gallery tabs | P0 | Align rating model to food vs services |
| P0-6 | Reviews: photos, helpful, one-per-user-per-place, report | P0 | Add uniqueness + report |
| P0-7 | Check-in (geo-validated) + pending-review reminders | P0 | Central nav CTA |
| P0-8 | Consumer signup + public profile basics | P0 | Beyond scout-only login |
| P0-9 | Favorites / want-to-go | P0 | |
| P0-10 | Amharic + English strings for core screens | P0 | |
| P0-11 | Capture lat/lng in submit form | P0 | Gap in current UI |

### 8.2 MVP+1 (growth)
| ID | Requirement | Priority |
| --- | --- | --- |
| P1-1 | Deals & vouchers (merchant-created set meals) + Telebirr/M-Pesa checkout or offline QR | P1 |
| P1-2 | Must-eat / hot lists by area & cuisine | P1 |
| P1-3 | UGC notes feed on Home (image-forward) | P1 |
| P1-4 | Messages: likes, comments, system; merchant chat inbox | P1 |
| P1-5 | Gamification: levels, badges, footprints, taste profile | P1 |
| P1-6 | Merchant claim + reply to reviews | P1 |
| P1-7 | Review smart tags / keyword filters | P1 |
| P1-8 | Dish-level recommendations | P1 |

### 8.3 Later
- Free-trial / sampling campaigns  
- Voice reviews  
- Advanced NLP review summarization  
- Delivery partner deep links  
- Multi-city expansion (Bahir Dar, Hawassa, Dire Dawa, Mekelle…)

---

## 9. Information architecture

### Bottom tabs
1. **Home** — discovery feed + categories + rankings  
2. **Map** — geo discovery  
3. **Check-in** — create visit / note / review entry  
4. **Messages** — social + merchant + system  
5. **Me** — profile, orders/vouchers, favorites, drafts, settings  

### Place detail tabs
`Overview | Deals | Recommended dishes | Reviews`

### Key objects
`User`, `Place`, `Category`, `Area`, `Review`, `ReviewMedia`, `CheckIn`, `Deal`, `Voucher`, `Favorite`, `MessageThread`, `Notification`, `Badge`, `List/Ranking`

---

## 10. Success metrics

| Metric | Definition | Early target (directional) |
| --- | --- | --- |
| Weekly Active Explorers | Users who search/browse ≥1× / week | Growing MoM in Addis |
| Places with ≥3 reviews | Quality density | Core Bole / Piazza / Kazanchis corridors first |
| Check-in → review conversion | Reviews within 48h of check-in | ≥25% |
| Search → place open rate | | Track funnel |
| Deal purchase → redemption | If deals launched | ≥40% redemption |
| Helpful rate | Helpful votes / review | Rising quality signal |
| Time-to-decision | Median time from open app to place detail | Decreasing |

---

## 11. Trust & safety

- Verified visit via check-in radius (and later deal redemption).  
- One substantive review per user per place (edits allowed).  
- Report / hide abusive content; admin moderation queue.  
- Anti-spam for fake reviews (velocity, device, merchant self-review blocks).  
- Clear disclosure for paid/promoted placements.

---

## 12. Technical constraints & reuse

**Reuse now**
- Places, categories, payment method tags, multi-criterion reviews, helpful votes, image compression, scout → admin approval.

**Extend**
- Geospatial queries (PostGIS or Haversine on lat/lng).  
- Auth for consumer registration.  
- New domains: check-ins, favorites, deals, messaging, gamification.  
- i18n (Amharic/English).  
- Map SDK (e.g. Mapbox / Google Maps) with Ethiopia coverage check.

**Performance**
- Keep media small; lazy-load feed; cache nearby results.

---

## 13. Phased roadmap

### Phase 0 — Foundation (current)
Directory + reviews + scout moderation.

### Phase 1 — Discovery MVP
Location, map, filters, check-in, favorites, consumer profiles, lat/lng completeness, bilingual core UI.

### Phase 2 — Conversion & retention
Deals/vouchers, rankings, UGC feed, messages, levels/badges, merchant claim & replies.

### Phase 3 — Scale
Multi-city, sampling campaigns, richer media, partnerships (delivery / ride-hail), stronger ads & analytics.

---

## 14. Open decisions

1. **Rating dimensions:** Keep Wi‑Fi/cleanliness for cafés/cowork, or switch food places to Taste / Environment / Service (Dianping-like)?  
2. **Web-first vs native app** for check-in accuracy and push notifications.  
3. **Deal payments:** platform collects vs voucher-only offline redemption in Phase 2.  
4. **Content language:** require bilingual reviews or allow user language with translation later?  
5. **Brand name lock:** MinAle vs consumer-facing Amharic brand mark.

---

## 15. Appendix — Dianping screen → MinAle mapping

| Dianping screen | MinAle feature | Phase |
| --- | --- | --- |
| Home (categories, rankings, UGC feed) | Home tab | 1–2 |
| Map + bottom list | Map tab | 1 |
| Messages (likes / comments / merchant chat) | Messages tab | 2 |
| Me (level, footprints, coupons) | Me tab | 1–2 |
| Gourmet search results | Category/search results | 1 |
| Business detail | Place detail | 1 |
| Deals tab | Deals & vouchers | 2 |
| Reviews tab + smart tags | Reviews + filters | 1–2 |
| Central check-in CTA | Check-in | 1 |

---

## 16. Companion artifacts

- **Miro user journey board** — end-to-end Explorer journey with six phases (Orient → Discover → Evaluate → Visit → Contribute → Stay engaged), steps, thoughts/feelings, pain points, and Ethiopia-specific opportunities. Board: [MinAle User Journey — Ethiopia Discovery](https://miro.com/app/board/uXjVEC4LMpc=/).
- **Figma UI demo** — mobile screens for Home, Map, Place Detail, Messages, and Me with MinAle tokens/components. File: [MinAle UI Demo — Ethiopia Discovery](https://www.figma.com/design/Nefv7r3XHqObpYGQHqVBoS).
- **Interactive HTML demo** — clickable prototype in `demo/` (Home, Map, check-in, place detail, deals, reviews, messages, profile).
