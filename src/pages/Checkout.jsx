import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const steps = [
  { id: 1, label: 'Shipping',  icon: '📦' },
  { id: 2, label: 'Payment',   icon: '💳' },
  { id: 3, label: 'Review',    icon: '📋' },
  { id: 4, label: 'Confirmed', icon: '✅' },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

function StepIndicator({ currentStep }) {
  return (
    <div className="checkout-steps" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={4}>
      {steps.map((step, i) => {
        const done    = currentStep > step.id;
        const active  = currentStep === step.id;
        return (
          <div key={step.id} className={`checkout-step ${active ? 'checkout-step--active' : ''} ${done ? 'checkout-step--done' : ''}`}>
            <div className="checkout-step__circle">
              {done ? <CheckIcon /> : <span>{done ? '' : step.id}</span>}
            </div>
            <span className="checkout-step__label">{step.label}</span>
            {i < steps.length - 1 && <div className={`checkout-step__line ${done ? 'checkout-step__line--done' : ''}`} />}
          </div>
        );
      })}
    </div>
  );
}

export default function Checkout() {
  const { items, subtotal, discount, total, coupon, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'US' });
  const [payment, setPayment]   = useState({ cardNumber: '', cardName: '', expiry: '', cvv: '', method: 'card' });

  const shippingCost = subtotal > 150 ? 0 : 9.99;
  const tax = (total + shippingCost) * 0.08;
  const grandTotal = total + shippingCost + tax;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = () => {
    setStep(4);
    clearCart();
  };

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim();
  const formatExpiry = (val) => val.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');

  if (items.length === 0 && step < 4) {
    return (
      <div className="checkout-page" id="checkout-page">
        <div className="container checkout-empty">
          <h2>Nothing to checkout</h2>
          <Link to="/products" className="btn btn-primary" id="checkout-empty-shop-btn">Shop Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page" id="checkout-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="checkout-breadcrumb">
          <Link to="/">Home</Link> › <Link to="/cart">Cart</Link> › <span>Checkout</span>
        </nav>

        <h1 className="checkout-title">Checkout</h1>

        <StepIndicator currentStep={step} />

        {step < 4 ? (
          <div className="checkout-layout">
            {/* Left: Steps */}
            <div className="checkout-main">
              {/* Step 1: Shipping */}
              {step === 1 && (
                <form className="checkout-form" onSubmit={handleShippingSubmit} id="shipping-form">
                  <div className="checkout-form__section">
                    <h2 className="checkout-form__section-title">Shipping Address</h2>
                    <div className="checkout-form__row">
                      <div className="form-group">
                        <label className="form-label">First Name *</label>
                        <input required className="form-input" placeholder="Alex" value={shipping.firstName} onChange={e => setShipping({...shipping, firstName: e.target.value})} id="shipping-first-name" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name *</label>
                        <input required className="form-input" placeholder="Rivera" value={shipping.lastName} onChange={e => setShipping({...shipping, lastName: e.target.value})} id="shipping-last-name" />
                      </div>
                    </div>
                    <div className="checkout-form__row">
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input required type="email" className="form-input" placeholder="alex@example.com" value={shipping.email} onChange={e => setShipping({...shipping, email: e.target.value})} id="shipping-email" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input type="tel" className="form-input" placeholder="+1 234 567 8900" value={shipping.phone} onChange={e => setShipping({...shipping, phone: e.target.value})} id="shipping-phone" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address *</label>
                      <input required className="form-input" placeholder="123 Main Street, Apt 4B" value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} id="shipping-address" />
                    </div>
                    <div className="checkout-form__row checkout-form__row--3">
                      <div className="form-group">
                        <label className="form-label">City *</label>
                        <input required className="form-input" placeholder="New York" value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} id="shipping-city" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">State *</label>
                        <input required className="form-input" placeholder="NY" value={shipping.state} onChange={e => setShipping({...shipping, state: e.target.value})} id="shipping-state" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">ZIP *</label>
                        <input required className="form-input" placeholder="10001" value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})} id="shipping-zip" />
                      </div>
                    </div>

                    {/* Shipping options */}
                    <h3 className="checkout-form__subsection">Shipping Method</h3>
                    <div className="checkout-shipping-options">
                      {[
                        { id: 'standard', label: 'Standard Shipping', sub: '5–7 business days', price: subtotal > 150 ? 'Free' : '$9.99' },
                        { id: 'express',  label: 'Express Shipping',  sub: '2–3 business days', price: '$19.99' },
                        { id: 'overnight',label: 'Overnight Shipping', sub: 'Next business day',  price: '$39.99' },
                      ].map(opt => (
                        <label key={opt.id} className="checkout-shipping-opt" htmlFor={`shipping-${opt.id}`}>
                          <input type="radio" name="shipping-method" id={`shipping-${opt.id}`} defaultChecked={opt.id === 'standard'} className="checkout-shipping-opt__radio" />
                          <div className="checkout-shipping-opt__info">
                            <span className="checkout-shipping-opt__label">{opt.label}</span>
                            <span className="checkout-shipping-opt__sub">{opt.sub}</span>
                          </div>
                          <span className={`checkout-shipping-opt__price ${opt.price === 'Free' ? 'checkout-shipping-opt__price--free' : ''}`}>
                            {opt.price}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="checkout-form__actions">
                    <Link to="/cart" className="btn btn-ghost" id="checkout-back-to-cart">← Back to Cart</Link>
                    <button type="submit" className="btn btn-primary btn-lg" id="checkout-to-payment-btn">
                      Continue to Payment →
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <form className="checkout-form" onSubmit={handlePaymentSubmit} id="payment-form">
                  <div className="checkout-form__section">
                    <h2 className="checkout-form__section-title">Payment Method</h2>

                    {/* Method tabs */}
                    <div className="checkout-payment-tabs">
                      {[
                        { id: 'card',   label: '💳 Credit / Debit Card' },
                        { id: 'paypal', label: '🅿️ PayPal' },
                        { id: 'apple',  label: '🍎 Apple Pay' },
                      ].map(m => (
                        <button
                          key={m.id}
                          type="button"
                          className={`checkout-payment-tab ${payment.method === m.id ? 'checkout-payment-tab--active' : ''}`}
                          onClick={() => setPayment({...payment, method: m.id})}
                          id={`payment-method-${m.id}`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    {payment.method === 'card' && (
                      <div className="checkout-card-form">
                        <div className="form-group">
                          <label className="form-label">Card Number *</label>
                          <input
                            required
                            className="form-input checkout-card-input"
                            placeholder="1234 5678 9012 3456"
                            value={payment.cardNumber}
                            onChange={e => setPayment({...payment, cardNumber: formatCard(e.target.value)})}
                            id="payment-card-number"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Name on Card *</label>
                          <input required className="form-input" placeholder="Alex Rivera" value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})} id="payment-card-name" />
                        </div>
                        <div className="checkout-form__row">
                          <div className="form-group">
                            <label className="form-label">Expiry *</label>
                            <input required className="form-input" placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment({...payment, expiry: formatExpiry(e.target.value)})} id="payment-expiry" />
                          </div>
                          <div className="form-group">
                            <label className="form-label">CVV *</label>
                            <input required className="form-input" placeholder="123" maxLength={4} value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value.replace(/\D/g, '')})} id="payment-cvv" />
                          </div>
                        </div>
                      </div>
                    )}

                    {payment.method !== 'card' && (
                      <div className="checkout-alt-payment">
                        <p>You'll be redirected to {payment.method === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete your payment securely.</p>
                      </div>
                    )}

                    <div className="checkout-secure-note">
                      <span>🔒</span>
                      <span>Your payment information is encrypted and secure. We never store your card details.</span>
                    </div>
                  </div>

                  <div className="checkout-form__actions">
                    <button type="button" className="btn btn-ghost" onClick={() => setStep(1)} id="checkout-back-to-shipping">← Back</button>
                    <button type="submit" className="btn btn-primary btn-lg" id="checkout-to-review-btn">
                      Review Order →
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className="checkout-review" id="checkout-review">
                  <div className="checkout-form__section">
                    <h2 className="checkout-form__section-title">Review Your Order</h2>

                    {/* Shipping */}
                    <div className="review-section">
                      <div className="review-section__header">
                        <h3>Shipping to</h3>
                        <button className="btn btn-ghost btn-sm" onClick={() => setStep(1)} id="review-edit-shipping">Edit</button>
                      </div>
                      <p className="review-section__text">{shipping.firstName} {shipping.lastName}</p>
                      <p className="review-section__text">{shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}</p>
                      <p className="review-section__text">{shipping.email}</p>
                    </div>

                    <div className="review-section">
                      <div className="review-section__header">
                        <h3>Payment</h3>
                        <button className="btn btn-ghost btn-sm" onClick={() => setStep(2)} id="review-edit-payment">Edit</button>
                      </div>
                      <p className="review-section__text">
                        {payment.method === 'card'
                          ? `Card ending in ${payment.cardNumber.replace(/\s/g, '').slice(-4)}`
                          : payment.method === 'paypal' ? 'PayPal' : 'Apple Pay'
                        }
                      </p>
                    </div>

                    {/* Items */}
                    <div className="review-items">
                      {items.map(item => (
                        <div key={`${item.id}-${item.selectedColor}`} className="review-item" id={`review-item-${item.id}`}>
                          <img src={item.images[0]} alt={item.name} className="review-item__img" />
                          <div className="review-item__info">
                            <p className="review-item__name">{item.name}</p>
                            <p className="review-item__qty">Qty: {item.quantity}</p>
                          </div>
                          <p className="review-item__price">${(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="checkout-form__actions">
                    <button className="btn btn-ghost" onClick={() => setStep(2)} id="checkout-back-to-payment">← Back</button>
                    <button className="btn btn-accent btn-lg" onClick={handlePlaceOrder} id="checkout-place-order-btn">
                      Place Order — ${grandTotal.toFixed(2)} →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Order Summary */}
            <div className="checkout-sidebar">
              <div className="checkout-order-summary">
                <h3 className="checkout-order-summary__title">Order Summary</h3>
                <div className="checkout-order-items">
                  {items.map(item => (
                    <div key={`${item.id}-${item.selectedColor}`} className="checkout-order-item">
                      <img src={item.images[0]} alt={item.name} className="checkout-order-item__img" />
                      <div className="checkout-order-item__info">
                        <p className="checkout-order-item__name">{item.name}</p>
                        <p className="checkout-order-item__qty">×{item.quantity}</p>
                      </div>
                      <p className="checkout-order-item__price">${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="checkout-order-totals">
                  <div className="checkout-order-row"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
                  {discount > 0 && <div className="checkout-order-row checkout-order-row--green"><span>Discount</span><span>−${discount.toFixed(2)}</span></div>}
                  <div className="checkout-order-row"><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span></div>
                  <div className="checkout-order-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                  <div className="checkout-order-divider" />
                  <div className="checkout-order-row checkout-order-row--total"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Step 4: Confirmation */
          <div className="checkout-confirmation" id="order-confirmation">
            <div className="checkout-confirmation__icon">🎉</div>
            <h2 className="checkout-confirmation__title">Order Confirmed!</h2>
            <p className="checkout-confirmation__sub">
              Thank you for your purchase! You'll receive a confirmation email at <strong>{shipping.email || 'your email'}</strong> shortly.
            </p>
            <div className="checkout-confirmation__order-id">
              Order #ESM-{Math.random().toString(36).slice(2, 8).toUpperCase()}
            </div>
            <div className="checkout-confirmation__actions">
              <Link to="/" className="btn btn-primary btn-lg" id="order-back-home-btn">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
