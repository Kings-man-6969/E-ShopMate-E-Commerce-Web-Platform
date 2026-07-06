import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, getRecommendations, reviews } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const HeartIcon = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
);

const TruckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const recommendations = getRecommendations(id);
  const productReviews = reviews[id] || [];

  const [activeImage, setActiveImage]     = useState(0);
  const [quantity, setQuantity]           = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || null);
  const [added, setAdded]                 = useState(false);

  const { addItem, openDrawer } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();

  if (!product) {
    return (
      <div className="detail-not-found">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addItem({ ...product, selectedColor }, selectedColor);
    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 2000);
  };

  const ratingBars = [5, 4, 3, 2, 1].map(star => {
    const count = productReviews.filter(r => Math.floor(r.rating) === star).length;
    const pct = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0;
    return { star, count, pct };
  });

  return (
    <div className="product-detail" id="product-detail-page">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb-bar">
        <div className="container">
          <nav className="detail-breadcrumb">
            <Link to="/" className="detail-breadcrumb__item">Home</Link>
            <span>›</span>
            <Link to="/products" className="detail-breadcrumb__item">Products</Link>
            <span>›</span>
            <Link to={`/products?category=${product.category}`} className="detail-breadcrumb__item">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </Link>
            <span>›</span>
            <span className="detail-breadcrumb__item detail-breadcrumb__item--current">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main */}
      <div className="container">
        <div className="detail-grid">
          {/* Images */}
          <div className="detail-images" id="product-images">
            <div className="detail-main-image">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="detail-main-image__img"
              />
              {product.badge && (
                <span className={`detail-badge badge badge-${product.badgeType}`}>{product.badge}</span>
              )}
            </div>
            <div className="detail-thumbnails">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`detail-thumb ${activeImage === i ? 'detail-thumb--active' : ''}`}
                  onClick={() => setActiveImage(i)}
                  id={`thumb-${i}`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info" id="product-info">
            <div className="detail-info__header">
              <p className="detail-category">{product.category}</p>
              <div className="detail-actions-row">
                <button
                  className={`detail-action-btn ${wishlisted ? 'detail-action-btn--active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                  id="detail-wishlist-btn"
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <HeartIcon filled={wishlisted} />
                </button>
                <button
                  className="detail-action-btn"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  id="detail-share-btn"
                  aria-label="Share product"
                >
                  <ShareIcon />
                </button>
              </div>
            </div>

            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <StarRating rating={product.rating} size="md" />
              <span className="detail-rating__score">{product.rating}</span>
              <span className="detail-rating__count">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="detail-price-row">
              <span className="detail-price">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="detail-price-original">${product.originalPrice.toLocaleString()}</span>
                  <span className="detail-price-discount">Save {discount}%</span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className={`detail-stock ${product.stock <= 5 ? 'detail-stock--low' : ''}`}>
              <span className="detail-stock__dot" />
              {product.stock <= 5
                ? `Only ${product.stock} left in stock — order soon`
                : 'In Stock & Ready to Ship'
              }
            </div>

            <p className="detail-description">{product.description}</p>

            {/* Features */}
            <div className="detail-features">
              {product.features.map(f => (
                <div key={f} className="detail-feature">
                  <span className="detail-feature__icon"><CheckIcon /></span>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            {/* Color selector */}
            {product.colors.length > 0 && (
              <div className="detail-color-selector">
                <p className="detail-selector-label">
                  Color: <strong style={{ color: selectedColor || 'inherit' }}>
                    {selectedColor || 'Select'}
                  </strong>
                </p>
                <div className="detail-colors">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`detail-color-btn ${selectedColor === color ? 'detail-color-btn--active' : ''}`}
                      style={{ background: color }}
                      onClick={() => setSelectedColor(color)}
                      id={`color-${color.replace('#', '')}`}
                      aria-label={`Select color ${color}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + CTA */}
            <div className="detail-cta">
              <div className="detail-qty">
                <button
                  className="detail-qty__btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >−</button>
                <span className="detail-qty__val">{quantity}</span>
                <button
                  className="detail-qty__btn"
                  onClick={() => setQuantity(q => q + 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>

              <button
                className={`btn btn-primary btn-lg detail-add-btn ${added ? 'detail-add-btn--added' : ''}`}
                onClick={handleAddToCart}
                id="detail-add-to-cart-btn"
              >
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>

            <button
              className="btn btn-accent btn-lg w-full"
              onClick={() => { addItem({ ...product, quantity }, selectedColor); navigate('/checkout'); }}
              id="detail-buy-now-btn"
            >
              Buy Now →
            </button>

            {/* Shipping info */}
            <div className="detail-shipping">
              <div className="detail-shipping__item">
                <TruckIcon />
                <span>Free shipping on orders over $150</span>
              </div>
              <div className="detail-shipping__item">
                <CheckIcon />
                <span>30-day hassle-free returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {productReviews.length > 0 && (
          <section className="detail-reviews" id="product-reviews">
            <div className="detail-reviews__header">
              <h2 className="section-title">Customer Reviews</h2>
            </div>
            <div className="reviews-layout">
              {/* Summary */}
              <div className="reviews-summary">
                <div className="reviews-summary__score">{product.rating}</div>
                <StarRating rating={product.rating} size="lg" />
                <p className="reviews-summary__count">{product.reviews.toLocaleString()} reviews</p>
                <div className="reviews-bars">
                  {ratingBars.map(({ star, pct }) => (
                    <div key={star} className="reviews-bar">
                      <span className="reviews-bar__label">{star}★</span>
                      <div className="reviews-bar__track">
                        <div className="reviews-bar__fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="reviews-bar__pct">{Math.round(pct)}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review cards */}
              <div className="reviews-list">
                {productReviews.map(review => (
                  <div key={review.id} className="review-card" id={`review-${review.id}`}>
                    <div className="review-card__header">
                      <div className="review-card__avatar">{review.avatar}</div>
                      <div>
                        <p className="review-card__author">{review.author}</p>
                        <p className="review-card__date">{review.date}</p>
                      </div>
                      <div className="review-card__rating">
                        <StarRating rating={review.rating} size="sm" />
                      </div>
                    </div>
                    <p className="review-card__text">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Recommendations */}
        <section className="detail-recommendations" id="product-recommendations">
          <div className="section-header">
            <div>
              <p className="section-label">You May Also Like</p>
              <h2 className="section-title">Recommended Products</h2>
            </div>
          </div>
          <div className="products-grid">
            {recommendations.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
