import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import StarRating from './StarRating';
import './ProductCard.css';

const HeartIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const CartIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const BADGE_STYLES = {
  accent:  { bg: 'var(--accent-muted)',   color: 'var(--accent-light)', border: 'rgba(245,158,11,0.2)' },
  primary: { bg: 'var(--primary-muted)',  color: 'var(--primary-light)', border: 'rgba(99,102,241,0.2)' },
  success: { bg: 'var(--success-muted)',  color: 'var(--success)',       border: 'rgba(16,185,129,0.2)' },
  danger:  { bg: 'var(--danger-muted)',   color: 'var(--danger)',        border: 'rgba(239,68,68,0.2)'  },
};

export default function ProductCard({ product, index = 0 }) {
  const [added, setAdded] = useState(false);
  const { addItem, openDrawer } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const wishlisted = isWishlisted(product.id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const badgeStyle = product.badgeType ? BADGE_STYLES[product.badgeType] : null;

  return (
    <Link
      to={`/products/${product.id}`}
      className="product-card"
      id={`product-card-${product.id}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Image */}
      <div className="product-card__image-wrap">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />

        {/* Overlay */}
        <div className="product-card__overlay">
          <button
            className={`product-card__add-btn ${added ? 'product-card__add-btn--added' : ''}`}
            onClick={handleAddToCart}
            id={`add-to-cart-${product.id}`}
            aria-label={`Add ${product.name} to cart`}
          >
            <CartIcon />
            <span>{added ? 'Added!' : 'Add to Cart'}</span>
          </button>
        </div>

        {/* Badges */}
        <div className="product-card__badges">
          {product.badge && badgeStyle && (
            <span className="product-card__badge" style={{
              background: badgeStyle.bg,
              color: badgeStyle.color,
              border: `1px solid ${badgeStyle.border}`,
            }}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="product-card__badge product-card__badge--discount">
              −{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className={`product-card__wishlist ${wishlisted ? 'product-card__wishlist--active' : ''}`}
          onClick={handleWishlist}
          id={`wishlist-${product.id}`}
          aria-label={`${wishlisted ? 'Remove from' : 'Add to'} wishlist`}
        >
          <HeartIcon filled={wishlisted} />
        </button>

        {/* Stock warning */}
        {product.stock <= 5 && (
          <div className="product-card__stock">Only {product.stock} left</div>
        )}
      </div>

      {/* Details */}
      <div className="product-card__details">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>

        <div className="product-card__rating">
          <StarRating rating={product.rating} size="sm" />
          <span className="product-card__review-count">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="product-card__pricing">
          <span className="product-card__price">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="product-card__original">${product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="product-card__colors">
            {product.colors.slice(0, 4).map((color, i) => (
              <span key={i} className="product-card__color" style={{ background: color }} title={color} />
            ))}
            {product.colors.length > 4 && (
              <span className="product-card__color-more">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
