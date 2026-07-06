import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import './CartDrawer.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
);

const COUPONS = {
  'SAVE20': { rate: 0.20, label: '20% Off' },
  'FIRST10': { rate: 0.10, label: '10% Off' },
  'ESHOP15': { rate: 0.15, label: '15% Off' },
};

export default function CartDrawer() {
  const {
    items, isOpen, closeDrawer, removeItem, updateQuantity,
    subtotal, discount, total, coupon, applyCoupon, removeCoupon, itemCount,
  } = useCart();

  const [couponInput, setCouponInput] = [
    typeof window !== 'undefined' ? (window.__couponInput || '') : '',
    (val) => { if (typeof window !== 'undefined') window.__couponInput = val; },
  ];

  const handleCoupon = (e) => {
    e.preventDefault();
    const input = e.target.coupon.value.toUpperCase().trim();
    if (COUPONS[input]) {
      applyCoupon({ code: input, ...COUPONS[input] });
      e.target.reset();
    } else {
      alert('Invalid coupon code');
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="cart-backdrop" onClick={closeDrawer} />}

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`} id="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__title">
            <span>Shopping Cart</span>
            {itemCount > 0 && <span className="cart-drawer__count">{itemCount}</span>}
          </div>
          <button className="cart-drawer__close" onClick={closeDrawer} id="cart-close-btn" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">🛍️</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started</p>
              <button className="btn btn-primary" onClick={closeDrawer} id="cart-continue-shopping">
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="cart-items">
                {items.map((item, idx) => (
                  <div className="cart-item" key={`${item.id}-${item.selectedColor}`} style={{ animationDelay: `${idx * 0.05}s` }}>
                    <div className="cart-item__image">
                      <img src={item.images[0]} alt={item.name} loading="lazy" />
                    </div>
                    <div className="cart-item__details">
                      <h4 className="cart-item__name">{item.name}</h4>
                      {item.selectedColor && (
                        <div className="cart-item__color">
                          <span style={{ background: item.selectedColor }} className="cart-item__color-dot" />
                        </div>
                      )}
                      <div className="cart-item__bottom">
                        <div className="cart-item__qty">
                          <button
                            className="cart-item__qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor)}
                            aria-label="Decrease quantity"
                          >−</button>
                          <span className="cart-item__qty-val">{item.quantity}</span>
                          <button
                            className="cart-item__qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor)}
                            aria-label="Increase quantity"
                          >+</button>
                        </div>
                        <span className="cart-item__price">${(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id, item.selectedColor)}
                      aria-label="Remove item"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="cart-coupon">
                {coupon ? (
                  <div className="cart-coupon__applied">
                    <span>🏷️ <strong>{coupon.code}</strong> — {coupon.label} applied</span>
                    <button onClick={removeCoupon} className="cart-coupon__remove">Remove</button>
                  </div>
                ) : (
                  <form onSubmit={handleCoupon} className="cart-coupon__form">
                    <input
                      type="text"
                      name="coupon"
                      placeholder="Coupon code"
                      className="form-input cart-coupon__input"
                      id="cart-coupon-input"
                    />
                    <button type="submit" className="btn btn-ghost btn-sm" id="cart-coupon-apply">Apply</button>
                  </form>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-summary">
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="cart-summary__row cart-summary__row--discount">
                  <span>Discount ({coupon.label})</span>
                  <span>−${discount.toFixed(0)}</span>
                </div>
              )}
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className="cart-summary__free">{subtotal > 150 ? 'Free' : '$9.99'}</span>
              </div>
              <div className="cart-summary__divider" />
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span>${(total + (subtotal <= 150 ? 9.99 : 0)).toLocaleString()}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn btn-primary w-full" onClick={closeDrawer} id="cart-checkout-btn">
              Proceed to Checkout →
            </Link>
            <Link to="/cart" className="btn btn-ghost w-full" onClick={closeDrawer} id="cart-view-cart-btn">
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
