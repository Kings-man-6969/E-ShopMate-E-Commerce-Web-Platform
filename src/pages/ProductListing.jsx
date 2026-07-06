import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductListing.css';

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const SortOptions = [
  { value: 'featured',   label: 'Featured'         },
  { value: 'price-asc',  label: 'Price: Low to High'},
  { value: 'price-desc', label: 'Price: High to Low'},
  { value: 'rating',     label: 'Highest Rated'     },
  { value: 'newest',     label: 'Newest'            },
  { value: 'reviews',    label: 'Most Reviewed'     },
];

const PRICE_RANGES = [
  { label: 'Under $100',         min: 0,    max: 100  },
  { label: '$100 – $300',        min: 100,  max: 300  },
  { label: '$300 – $600',        min: 300,  max: 600  },
  { label: '$600 – $1000',       min: 600,  max: 1000 },
  { label: '$1000+',             min: 1000, max: Infinity },
];

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sort, setSort]               = useState('featured');
  const [priceRange, setPriceRange]   = useState(null);
  const [minRating, setMinRating]     = useState(0);
  const [selectedCats, setSelectedCats] = useState([]);

  const searchQuery  = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';

  // Init from URL param
  useEffect(() => {
    if (categoryParam && !selectedCats.includes(categoryParam)) {
      setSelectedCats([categoryParam]);
    }
  }, [categoryParam]);

  const toggleCategory = (catId) => {
    setSelectedCats(prev =>
      prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
    );
  };

  const filtered = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }

    // Category
    if (selectedCats.length > 0) {
      result = result.filter(p => selectedCats.includes(p.category));
    }

    // Price
    if (priceRange) {
      result = result.filter(p => p.price >= priceRange.min && p.price < priceRange.max);
    }

    // Rating
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Sort
    switch (sort) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break;
      case 'reviews':    result.sort((a, b) => b.reviews - a.reviews); break;
      case 'newest':     result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      default: result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedCats, priceRange, minRating, sort]);

  const clearFilters = () => {
    setSelectedCats([]);
    setPriceRange(null);
    setMinRating(0);
    setSort('featured');
  };

  const hasFilters = selectedCats.length > 0 || priceRange || minRating > 0;

  return (
    <div className="product-listing" id="product-listing-page">
      {/* Page Header */}
      <div className="listing-header">
        <div className="container">
          <div className="listing-header__inner">
            <div>
              <nav className="listing-breadcrumb" aria-label="Breadcrumb">
                <Link to="/" className="listing-breadcrumb__item">Home</Link>
                <span className="listing-breadcrumb__sep">›</span>
                <span className="listing-breadcrumb__item listing-breadcrumb__item--current">
                  {searchQuery ? `Search: "${searchQuery}"` : 'All Products'}
                </span>
              </nav>
              <h1 className="listing-header__title">
                {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
              </h1>
              <p className="listing-header__count">{filtered.length} products found</p>
            </div>

            <div className="listing-header__actions">
              <button
                className={`btn btn-ghost btn-sm ${sidebarOpen ? 'listing-filter-btn--active' : ''}`}
                onClick={() => setSidebarOpen(!sidebarOpen)}
                id="toggle-filters-btn"
              >
                <FilterIcon />
                {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
              </button>

              <select
                className="listing-sort"
                value={sort}
                onChange={e => setSort(e.target.value)}
                id="sort-select"
              >
                {SortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active filter chips */}
          {hasFilters && (
            <div className="listing-active-filters">
              {selectedCats.map(cat => (
                <span key={cat} className="filter-chip">
                  {categories.find(c => c.id === cat)?.name}
                  <button onClick={() => toggleCategory(cat)} className="filter-chip__remove" aria-label="Remove filter">×</button>
                </span>
              ))}
              {priceRange && (
                <span className="filter-chip">
                  {priceRange.label}
                  <button onClick={() => setPriceRange(null)} className="filter-chip__remove" aria-label="Remove price filter">×</button>
                </span>
              )}
              {minRating > 0 && (
                <span className="filter-chip">
                  {minRating}+ Stars
                  <button onClick={() => setMinRating(0)} className="filter-chip__remove" aria-label="Remove rating filter">×</button>
                </span>
              )}
              <button className="filter-chip filter-chip--clear" onClick={clearFilters} id="clear-filters-btn">
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main */}
      <div className="container">
        <div className={`listing-layout ${sidebarOpen ? 'listing-layout--with-sidebar' : ''}`}>
          {/* Sidebar */}
          {sidebarOpen && (
            <aside className="listing-sidebar" id="filter-sidebar">
              {/* Categories */}
              <div className="filter-section">
                <h3 className="filter-section__title">Category</h3>
                <div className="filter-options">
                  {categories.filter(c => c.id !== 'all').map(cat => (
                    <label key={cat.id} className="filter-option" id={`filter-cat-${cat.id}`}>
                      <input
                        type="checkbox"
                        className="filter-option__checkbox"
                        checked={selectedCats.includes(cat.id)}
                        onChange={() => toggleCategory(cat.id)}
                      />
                      <span className="filter-option__icon">{cat.icon}</span>
                      <span className="filter-option__label">{cat.name}</span>
                      <span className="filter-option__count">{cat.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-divider" />

              {/* Price */}
              <div className="filter-section">
                <h3 className="filter-section__title">Price Range</h3>
                <div className="filter-options">
                  {PRICE_RANGES.map(range => (
                    <label key={range.label} className="filter-option" id={`filter-price-${range.label.replace(/\s/g, '-')}`}>
                      <input
                        type="radio"
                        name="price-range"
                        className="filter-option__checkbox"
                        checked={priceRange?.label === range.label}
                        onChange={() => setPriceRange(priceRange?.label === range.label ? null : range)}
                      />
                      <span className="filter-option__label">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-divider" />

              {/* Rating */}
              <div className="filter-section">
                <h3 className="filter-section__title">Minimum Rating</h3>
                <div className="filter-options">
                  {[4.5, 4.0, 3.5, 3.0].map(r => (
                    <label key={r} className="filter-option" id={`filter-rating-${r}`}>
                      <input
                        type="radio"
                        name="rating"
                        className="filter-option__checkbox"
                        checked={minRating === r}
                        onChange={() => setMinRating(minRating === r ? 0 : r)}
                      />
                      <span className="filter-stars">
                        {'★'.repeat(Math.floor(r))} {r % 1 ? '½' : ''}
                      </span>
                      <span className="filter-option__label">{r}+</span>
                    </label>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <>
                  <div className="filter-divider" />
                  <button className="btn btn-ghost w-full btn-sm" onClick={clearFilters} id="sidebar-clear-filters">
                    Clear All Filters
                  </button>
                </>
              )}
            </aside>
          )}

          {/* Grid */}
          <main className="listing-main">
            {filtered.length === 0 ? (
              <div className="listing-empty" id="listing-empty-state">
                <div className="listing-empty__icon">🔍</div>
                <h2>No products found</h2>
                <p>Try adjusting your filters or search term.</p>
                <button className="btn btn-primary" onClick={clearFilters} id="listing-clear-btn">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={`listing-grid ${sidebarOpen ? 'listing-grid--3col' : 'listing-grid--4col'}`}>
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
