import { Link } from 'react-router-dom';
import './Footer.css';

const FooterLogo = () => (
  <div className="footer-logo">
    <span className="footer-logo__icon">⚡</span>
    <span className="footer-logo__text">
      E<span className="footer-logo__accent">Shop</span>Mate
    </span>
  </div>
);

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <FooterLogo />
            <p className="footer__tagline">
              A premium shopping experience powered by modern technology and curated taste.
            </p>
            <div className="footer__socials">
              {['Twitter', 'Instagram', 'LinkedIn', 'GitHub'].map(s => (
                <a key={s} href="#" className="footer__social-link" aria-label={s} id={`footer-social-${s.toLowerCase()}`}>
                  {s.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Shop',
              links: [
                { label: 'All Products', to: '/products' },
                { label: 'Electronics', to: '/products?category=electronics' },
                { label: 'Fashion', to: '/products?category=fashion' },
                { label: 'Home & Living', to: '/products?category=home' },
                { label: 'Beauty', to: '/products?category=beauty' },
              ],
            },
            {
              title: 'Account',
              links: [
                { label: 'Sign In', to: '/auth' },
                { label: 'My Cart', to: '/cart' },
                { label: 'Checkout', to: '/checkout' },
                { label: 'Order History', to: '/auth' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About Us', to: '/' },
                { label: 'Careers', to: '/' },
                { label: 'Privacy Policy', to: '/' },
                { label: 'Terms of Service', to: '/' },
                { label: 'Contact', to: '/' },
              ],
            },
          ].map(col => (
            <div className="footer__col" key={col.title}>
              <h4 className="footer__col-title">{col.title}</h4>
              <ul className="footer__col-links">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="footer__link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer__newsletter">
            <h4 className="footer__col-title">Stay in the Loop</h4>
            <p className="footer__newsletter-text">Get exclusive deals and new arrivals in your inbox.</p>
            <form className="footer__newsletter-form" onSubmit={e => e.preventDefault()} id="footer-newsletter-form">
              <input
                type="email"
                placeholder="your@email.com"
                className="form-input footer__newsletter-input"
                id="footer-email-input"
              />
              <button type="submit" className="btn btn-primary footer__newsletter-btn" id="footer-subscribe-btn">
                Subscribe
              </button>
            </form>
            <div className="footer__features">
              {['Free shipping over $150', '30-day returns', '24/7 support'].map(f => (
                <div key={f} className="footer__feature">
                  <span className="footer__feature-dot">✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">© 2025 E-ShopMate. All rights reserved.</p>
          <div className="footer__payments">
            {['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay'].map(p => (
              <span key={p} className="footer__payment-badge">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
