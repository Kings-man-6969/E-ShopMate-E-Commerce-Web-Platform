<div align="center">

# ⚡ E-ShopMate

### Premium E-Commerce Web Platform

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

A full-featured, production-grade e-commerce platform built with React — featuring a premium dark design system, smooth animations, and a complete shopping flow from discovery to checkout.

</div>

---

## ✨ Features

### 🛒 Shopping Experience
- **Product Listing** — Filterable, searchable grid with sort options (price, rating, newest)
- **Filter Sidebar** — Category, price range, and minimum rating filters with active chips
- **Product Detail** — Multi-image gallery, color swatches, quantity selector, and customer reviews
- **Personalized Recommendations** — Related product feed on every product page
- **URL-driven Search** — Search persists in the URL for shareable queries

### 🛍️ Cart & Checkout
- **Slide-in Cart Drawer** — Quick-add from anywhere, quantity control, coupon codes
- **Full Cart Page** — Table layout with free-shipping progress indicator
- **Multi-Step Checkout** — Shipping → Payment → Review → Order Confirmed
- **Coupon Codes** — `SAVE20`, `FIRST10`, `ESHOP15`
- **LocalStorage Persistence** — Cart survives page refresh

### 🔐 Authentication
- Login / Register with form validation
- Social login flow (Google, GitHub)
- Guest access option
- Wishlist per user session

### 🎨 Design System
- **Deep navy + electric indigo + warm amber** color palette
- **50+ CSS custom properties** (design tokens for spacing, color, radius, shadow, typography)
- Glassmorphism cards with `backdrop-filter`
- Micro-animations: hover lifts, image zoom, slide-in drawer, fade-in-up stagger
- Fully responsive — mobile → tablet → desktop

---

## 🖥️ Pages

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Hero, perks bar, category grid, featured products, tabbed explorer, promo banner |
| `/products` | **Product Listing** | Filter sidebar, sort, search, responsive grid |
| `/products/:id` | **Product Detail** | Gallery, reviews, add-to-cart, recommendations |
| `/cart` | **Cart** | Order table, coupon, summary, free shipping progress |
| `/checkout` | **Checkout** | 4-step form with stepper UI |
| `/auth` | **Auth** | Login / Register with glassmorphism card |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 (with JSX) |
| Build Tool | Vite 8 |
| Routing | React Router v6 |
| State Management | React Context + `useReducer` |
| Styling | Pure CSS3 with CSS Custom Properties |
| Data | Mock JSON service (simulating REST API) |
| Fonts | Inter (Google Fonts) |
| Icons | Inline SVG |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/Kings-man-6969/E-ShopMate-E-Commerce-Web-Platform.git

# Navigate to the project
cd E-ShopMate-E-Commerce-Web-Platform

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── context/
│   ├── CartContext.jsx      # Cart state: items, drawer, coupons, totals
│   └── AuthContext.jsx      # Auth state: user, login, wishlist
├── data/
│   └── products.js          # Mock REST API data (18 products, 5 categories)
├── components/
│   ├── Navbar.jsx / .css    # Sticky navbar: search, cart badge, user menu
│   ├── CartDrawer.jsx / .css # Slide-in cart panel
│   ├── ProductCard.jsx / .css # Product card with hover overlay & quick-add
│   ├── StarRating.jsx        # Partial-fill star rating component
│   └── Footer.jsx / .css    # Multi-column footer with newsletter
├── pages/
│   ├── Home.jsx / .css          # Landing page
│   ├── ProductListing.jsx / .css # Filtered product grid
│   ├── ProductDetail.jsx / .css  # Full product view
│   ├── Cart.jsx / .css           # Cart management
│   ├── Checkout.jsx / .css       # Multi-step checkout
│   └── Auth.jsx / .css           # Login / Register
├── App.jsx                  # Routing + provider wrapping
├── main.jsx                 # React entry point
└── index.css                # Global design system & tokens
```

---

## 🎨 Design Tokens (CSS Variables)

```css
--bg-base:       #06070f      /* Near-black deep navy */
--primary:       #6366f1      /* Electric indigo */
--primary-light: #818cf8
--accent:        #f59e0b      /* Warm amber */
--success:       #10b981
--text-primary:  #f1f5f9
--text-muted:    #64748b
--border-subtle: #1e2a42
```

---

## 🧪 Testing the Coupons

In the cart drawer or cart page, apply these coupon codes:

| Code | Discount |
|---|---|
| `SAVE20` | 20% off |
| `FIRST10` | 10% off |
| `ESHOP15` | 15% off |

---

## 📄 License

MIT © 2025 [Kings-man-6969](https://github.com/Kings-man-6969)
