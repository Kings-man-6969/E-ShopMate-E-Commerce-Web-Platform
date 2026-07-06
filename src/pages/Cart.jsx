import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

const COUPONS = {
  'SAVE20':  { rate: 0.20, label: '20% Off' },
  'FIRST10': { rate: 0.10, label: '10% Off' },
  'ESHOP15': { rate: 0.15, label: '15% Off' },
};

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart,
          subtotal, discount, total, coupon, applyCoupon, removeCoupon, itemCount } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const navigate = useNavigate();

  const handleCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      applyCoupon({ code, ...COUPONS[code] });
      setCouponInput('');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try SAVE20, FIRST10, or ESHOP15');
    }
  };

  const shipping = subtotal > 150 ? 0 : 9.99;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="cart-page cart-page--empty" id="cart-page">
        <div className="container">
          <div className="cart-empty-state">
            <div className="cart-empty-state__icon">🛒</div>
            <h1 className="cart-empty-state__title">Your cart is empty</h1>
            <p className="cart-empty-state__sub">Looks like you haven't added anything yet.</p>
            <Link to="/products" className="btn btn-primary btn-lg" id="cart-empty-shop-btn">
              Start Shopping →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page" id="cart-page">
      <div className="container">
        {/* Header */}
        <div className="cart-page__header">
          <div>
            <h1 className="cart-page__title">Shopping Cart</h1>
            <p className="cart-page__count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={clearCart} id="cart-clear-btn">
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items-panel">
            {/* Column headers */}
            <div className="cart-table-head">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span />
            </div>

            {items.map((item) => (
              <div className="cart-row" key={`${item.id}-${item.selectedColor}`} id={`cart-row-${item.id}`}>
                {/* Product */}
                <div className="cart-row__product">
                  <Link to={`/products/${item.id}`} className="cart-row__img-link">
                    <img src={item.images[0]} alt={item.name} className="cart-row__img" />
                  </Link>
                  <div className="cart-row__info">
                    <Link to={`/products/${item.id}`} className="cart-row__name">{item.name}</Link>
                    <span className="cart-row__cat">{item.category}</span>
                    {item.selectedColor && (
                      <div className="cart-row__color">
                        <span className="cart-row__color-dot" style={{ background: item.selectedColor }} />
                        <span className="cart-row__color-label">Color selected</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="cart-row__price">
                  <span>${item.price.toLocaleString()}</span>
                  {item.originalPrice && (
                    <span className="cart-row__original">${item.originalPrice}</span>
                  )}
                </div>

                {/* Qty */}
                <div className="cart-row__qty">
                  <button
                    className="cart-row__qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor)}
                    aria-label="Decrease"
                  >−</button>
                  <span className="cart-row__qty-val">{item.quantity}</span>
                  <button
                    className="cart-row__qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor)}
                    aria-label="Increase"
                  >+</button>
                </div>

                {/* Total */}
                <div className="cart-row__total">
                  ${(item.price * item.quantity).toLocaleString()}
                </div>

                {/* Remove */}
                <button
                  className="cart-row__remove"
                  onClick={() => removeItem(item.id, item.selectedColor)}
                  aria-label="Remove item"
                  id={`remove-item-${item.id}`}
                >
                  <TrashIcon />
                </button>
              </div>
            ))}

            {/* Continue shopping */}
            <div className="cart-continue">
              <Link to="/products" className="btn btn-ghost" id="cart-continue-btn">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary-panel" id="cart-summary">
            <h2 className="cart-summary-panel__title">Order Summary</h2>

            {/* Coupon */}
            <div className="cart-coupon-section">
              <p className="cart-coupon-section__label">Coupon Code</p>
              {coupon ? (
                <div className="cart-coupon-section__applied">
                  <span>🏷️ <strong>{coupon.code}</strong> — {coupon.label} applied!</span>
                  <button className="cart-coupon-section__remove" onClick={removeCoupon} id="cart-remove-coupon">×</button>
                </div>
              ) : (
                <form onSubmit={handleCoupon} className="cart-coupon-section__form">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="form-input"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    id="cart-coupon-field"
                  />
                  <button type="submit" className="btn btn-outline-primary" id="cart-apply-coupon">Apply</button>
                </form>
              )}
              {couponError && <p className="cart-coupon-section__error">{couponError}</p>}
              {!coupon && <p className="cart-coupon-section__hint">Try: SAVE20, FIRST10, ESHOP15</p>}
            </div>

            <div className="cart-summary-panel__rows">
              <div className="cart-summary-panel__row">
                <span>Subtotal ({itemCount} items)</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="cart-summary-panel__row cart-summary-panel__row--discount">
                  <span>Discount ({coupon.label})</span>
                  <span>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="cart-summary-panel__row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'cart-free-shipping' : ''}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="cart-summary-panel__row">
                <span>Tax (estimated)</span>
                <span>${(grandTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-summary-panel__total">
              <span>Total</span>
              <span>${(grandTotal + grandTotal * 0.08).toFixed(2)}</span>
            </div>

            {subtotal <= 150 && (
              <div className="cart-free-shipping-progress">
                <div className="cart-free-shipping-progress__bar">
                  <div
                    className="cart-free-shipping-progress__fill"
                    style={{ width: `${Math.min((subtotal / 150) * 100, 100)}%` }}
                  />
                </div>
                <p className="cart-free-shipping-progress__text">
                  Add <strong>${(150 - subtotal).toFixed(0)}</strong> more for free shipping!
                </p>
              </div>
            )}

            <button className="btn btn-primary btn-lg w-full" onClick={() => navigate('/checkout')} id="cart-checkout-btn">
              Proceed to Checkout →
            </button>

            <div className="cart-security">
              <span>🔒</span>
              <span>Secure, encrypted checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
