import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products, categories, getFeaturedProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const TruckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

const StarFullIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const PERKS = [
  { icon: <TruckIcon />,   title: 'Free Shipping',    desc: 'On all orders over $150',       color: '#6366f1' },
  { icon: <RefreshIcon />, title: '30-Day Returns',   desc: 'Hassle-free return policy',       color: '#10b981' },
  { icon: <ShieldIcon />,  title: 'Secure Checkout',  desc: 'SSL encrypted payments',          color: '#f59e0b' },
  { icon: <StarFullIcon />,title: 'Premium Quality',  desc: 'Curated, top-rated products',     color: '#ec4899' },
];

const HERO_STATS = [
  { value: '50K+',  label: 'Products'   },
  { value: '200K+', label: 'Customers'  },
  { value: '4.9★',  label: 'Rating'     },
  { value: '99%',   label: 'Satisfaction' },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const navigate = useNavigate();

  const featured = getFeaturedProducts();
  const catProducts = activeCategory === 'all'
    ? products.slice(0, 8)
    : products.filter(p => p.category === activeCategory).slice(0, 8);

  const displayCategories = categories.filter(c => c.id !== 'all');

  return (
    <div className="home">
      {/* ── HERO ── */}
      <section className="hero" id="hero-section">
        <div className="hero__bg">
          <div className="hero__bg-glow hero__bg-glow--1" />
          <div className="hero__bg-glow hero__bg-glow--2" />
          <div className="hero__bg-glow hero__bg-glow--3" />
          <div className="hero__grid-pattern" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__label">
              <span className="hero__label-dot" />
              New Collection 2025
            </div>

            <h1 className="hero__title">
              Discover
              <br />
              <span className="gradient-text">Premium</span>
              <br />
              Products
            </h1>

            <p className="hero__subtitle">
              Curated collections of electronics, fashion, and lifestyle goods —
              handpicked for quality and designed to impress.
            </p>

            <div className="hero__actions">
              <Link to="/products" className="btn btn-primary btn-lg" id="hero-shop-now-btn">
                Shop Now <ArrowIcon />
              </Link>
              <Link to="/products?category=electronics" className="btn btn-ghost btn-lg" id="hero-explore-btn">
                Explore Electronics
              </Link>
            </div>

            <div className="hero__stats">
              {HERO_STATS.map(s => (
                <div key={s.label} className="hero__stat">
                  <span className="hero__stat-value">{s.value}</span>
                  <span className="hero__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="hero__visual">
            <div className="hero__card-stack">
              <div className="hero__product-showcase">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
                  alt="Featured headphones"
                  className="hero__product-img"
                  onLoad={() => setHeroImageLoaded(true)}
                />
                <div className="hero__product-card">
                  <div className="hero__product-card-inner">
                    <p className="hero__product-card-name">AirPulse Pro</p>
                    <p className="hero__product-card-price">$299</p>
                  </div>
                  <div className="hero__product-card-badge">Best Seller</div>
                </div>
              </div>
              <div className="hero__floating-card hero__floating-card--1">
                <span className="hero__fc-emoji">⭐</span>
                <div>
                  <p className="hero__fc-title">Top Rated</p>
                  <p className="hero__fc-sub">4.9 / 5.0</p>
                </div>
              </div>
              <div className="hero__floating-card hero__floating-card--2">
                <span className="hero__fc-emoji">🛍️</span>
                <div>
                  <p className="hero__fc-title">Just ordered!</p>
                  <p className="hero__fc-sub">2 mins ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PERKS ── */}
      <section className="perks" id="perks-section">
        <div className="container">
          <div className="perks__grid">
            {PERKS.map((p, i) => (
              <div className="perk-card" key={p.title} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="perk-card__icon" style={{ color: p.color, background: `${p.color}18` }}>
                  {p.icon}
                </div>
                <div>
                  <h3 className="perk-card__title">{p.title}</h3>
                  <p className="perk-card__desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="section categories-section" id="categories-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Browse</p>
              <h2 className="section-title">Shop by Category</h2>
            </div>
            <Link to="/products" className="btn btn-ghost btn-sm" id="categories-view-all-btn">
              View All →
            </Link>
          </div>

          <div className="categories-grid">
            {displayCategories.map((cat, i) => (
              <Link
                to={`/products?category=${cat.id}`}
                key={cat.id}
                className="category-card"
                id={`category-card-${cat.id}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="category-card__icon">{cat.icon}</span>
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__count">{cat.count} items</p>
                <span className="category-card__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section className="section" id="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Handpicked</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/products" className="btn btn-ghost btn-sm" id="featured-view-all-btn">
              View All →
            </Link>
          </div>
          <div className="products-grid">
            {featured.slice(0, 6).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPLORE BY CATEGORY (tabbed) ── */}
      <section className="section" id="explore-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Explore</p>
              <h2 className="section-title">All Products</h2>
            </div>
          </div>

          {/* Tabs */}
          <div className="category-tabs" role="tablist" id="product-category-tabs">
            {categories.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'category-tab--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                id={`tab-${cat.id}`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="products-grid mt-8">
            {catProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="home__load-more">
            <button
              className="btn btn-outline-primary btn-lg"
              onClick={() => navigate(`/products${activeCategory !== 'all' ? `?category=${activeCategory}` : ''}`)}
              id="home-load-more-btn"
            >
              View All {activeCategory !== 'all' ? categories.find(c => c.id === activeCategory)?.name : 'Products'}
            </button>
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="promo-banner" id="promo-banner">
        <div className="container">
          <div className="promo-banner__inner">
            <div className="promo-banner__content">
              <span className="badge badge-accent">Limited Time</span>
              <h2 className="promo-banner__title">Get 20% Off Your First Order</h2>
              <p className="promo-banner__sub">
                Use code <strong className="promo-banner__code">FIRST20</strong> at checkout. Valid for new customers only.
              </p>
              <Link to="/auth" className="btn btn-accent btn-lg" id="promo-signup-btn">
                Sign Up & Save →
              </Link>
            </div>
            <div className="promo-banner__visual">
              <div className="promo-banner__circle" />
              <span className="promo-banner__big-text">20%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
