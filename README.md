# Swiggy Deal Finder

A discovery and engagement layer for Swiggy that surfaces the best food deals to users — increasing coupon redemption, reducing cart abandonment, and driving organic growth.

I'm building a web app that attacks two measurable leaks in the Swiggy funnel: **cart abandonment** and **notification fatigue**.

When a price-sensitive user can't find a coupon for their intended dish and is about to drop off, the app recovers that moment — it surfaces a discounted, well-rated alternative and shows the exact final price (delivery, GST, coupon applied) before they commit, converting an abandoned session into an order and lifting redemption on coupons Swiggy is already funding. **Even a 1-2% recovery on abandoned price-sensitive sessions is meaningful at Swiggy's order volume.**

Second, instead of push notifications most users ignore, it offers opt-in deal alerts plus shareable deal links — so engagement and new-user acquisition come from expressed intent, not interruption. Every order it generates flows back to Swiggy's platform; the app only makes the existing demand convert better.

---

## Other Problems It Solves

Beyond those two core leaks, the app also addresses:

- **Coupons go unnoticed** — Users have to manually hunt for applicable coupon codes. Most never do. The app auto-surfaces the best coupon for every dish.
- **Good deals have no discoverability** — A restaurant offering a 60% discount is buried in the same grid as one offering none. The app ranks all deals by effective price.
- **No virality in deals** — Without shareable deal links, Swiggy loses free word-of-mouth acquisition. The app makes every deal one-click shareable.
- **Low repeat engagement** — Without personalized alerts or saved deal tracking, every session starts from zero. Opt-in alerts bring users back.

---

## What This App Does

This app uses the Swiggy MCP API to close those gaps. It is **not** a competitor to Swiggy. It is a **front-end companion** that drives more engaged users back to Swiggy to complete orders.

### 1. Coupon Visibility → Higher Redemption

Every restaurant and dish is shown with its **best available coupon already applied**, sorted by effective price. Users see exactly what they pay — and how much they save — before clicking through.

For Swiggy, this means **coupon campaigns that were created but never found finally get discovered and used.**

### 2. Exact Price Transparency → Lower Cart Abandonment

The "exact price" feature simulates adding an item to cart, applies the optimal coupon, and returns an itemized breakdown — food price, delivery fee, GST, surge pricing, and total.

Users know the final number upfront. Uncertainty is removed, and **cart abandonment drops.**

### 3. Deal Sharing → Organic Acquisition

Any deal can be shared as a 4-hour expiring link with a full snapshot — restaurant, item, original price, coupon applied, effective price. No screenshots, no explanations.

For Swiggy, every shared link is **free, trust-based, peer-driven user acquisition.** A friend clicks the link, sees the deal, and orders on Swiggy.

### 4. Price-Drop Alerts → Retention & Repeat Orders

Users can set alerts on specific dishes, restaurants, or budget thresholds. When the conditions are met — e.g., "notify me if this biryani drops below ₹200" — they receive an email or Telegram message.

This **brings users back to Swiggy** without paid retargeting. Every alert that fires is a potential order.

### 5. Dish Search → Cross-Restaurant Discovery

Users search for a menu item (e.g., "butter chicken") and see which restaurants near them offer it, at what price, and with what coupon discount.

For Swiggy, this surfaces **long-tail restaurant inventory** that might otherwise go unnoticed.

---

## How the MCP API Is Used

The app integrates with the following MCP tools. Every call is authenticated per-user (OAuth 2.1 with PKCE), and results are cached in Redis to minimize load.

| MCP Tool | Purpose | Swiggy Benefit |
|---|---|---|
| `search_restaurants` | Discover restaurants available at a delivery address | — |
| `get_restaurant_menu` | Fetch menu items for deal evaluation | — |
| `fetch_food_coupons` | Get applicable coupons per restaurant + address | **Coupons get applied instead of going unused** |
| `apply_food_coupon` | Simulate coupon application for exact price | — |
| `update_food_cart` | Temporarily add items for price simulation | — |
| `get_food_cart` | Read cart state to calculate itemized total | — |
| `flush_food_cart` | Restore user's original cart after simulation | — |
| `get_food_orders` | Retrieve past orders to show favorites | **Increases repeat ordering of known dishes** |
| `search_menu` | Search menu items by name | **Surfaces under-discovered inventory** |

The app **never places orders**, **never modifies permanent cart state**, and **never bypasses Swiggy's checkout flow.** Every MCP call ends with the user's cart restored to its original state. All order completion happens on Swiggy.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + Tailwind CSS + shadcn/ui |
| State | Zustand + TanStack Query |
| Database | PostgreSQL + Drizzle ORM |
| Cache | Redis (ioredis) |
| Auth | OAuth 2.1 (PKCE) + iron-session |
| Notifications | Nodemailer (email) + Telegraf (Telegram) |
| Background Jobs | BullMQ |
| Deployment | Vercel |

The app is built to be **lightweight on Swiggy's infrastructure**: MCP responses are cached aggressively (5–10 min TTL), and user authentication ensures every call is scoped to a real Swiggy account.


---

> Built with the Swiggy MCP API to put great food deals in front of the people who want them most — increasing engagement, redemption, and retention for Swiggy. Huge thanks to Swiggy for allowing to integrate via Swiggy's Builder's Club.
