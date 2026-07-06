import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartDrawer from './CartDrawer';
import './Navbar.css';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { itemCount, toggleDrawer }   = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { to: '/',         label: 'Home'       },
    { to: '/products', label: 'Products'   },
    { to: '/products?category=electronics', label: 'Electronics' },
    { to: '/products?category=fashion',     label: 'Fashion'     },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" id="nav-logo">
            <span className="navbar__logo-icon">⚡</span>
            <span className="navbar__logo-text">
              E<span className="navbar__logo-accent">Shop</span>Mate
            </span>
          </Link>

          {/* Nav Links (desktop) */}
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`navbar__link ${location.pathname === link.to.split('?')[0] ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Search */}
            <div className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}>
              {searchOpen ? (
                <form onSubmit={handleSearch} className="navbar__search-form">
                  <SearchIcon />
                  <input
                    ref={searchRef}
                    className="navbar__search-input"
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    id="nav-search-input"
                  />
                  <button type="button" className="navbar__search-close" onClick={() => setSearchOpen(false)}>
                    <CloseIcon />
                  </button>
                </form>
              ) : (
                <button className="navbar__icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search" id="nav-search-btn">
                  <SearchIcon />
                </button>
              )}
            </div>

            {/* Wishlist */}
            <button className="navbar__icon-btn" onClick={() => navigate('/products')} aria-label="Wishlist" id="nav-wishlist-btn">
              <HeartIcon />
            </button>

            {/* Cart */}
            <button className="navbar__icon-btn navbar__cart-btn" onClick={toggleDrawer} aria-label="Cart" id="nav-cart-btn">
              <CartIcon />
              {itemCount > 0 && (
                <span className="navbar__cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>
              )}
            </button>

            {/* User */}
            <div className="navbar__user" id="nav-user-menu">
              <button
                className={`navbar__user-btn ${isAuthenticated ? 'navbar__user-btn--authenticated' : ''}`}
                onClick={() => isAuthenticated ? setUserMenuOpen(!userMenuOpen) : navigate('/auth')}
                id="nav-user-btn"
              >
                {isAuthenticated ? (
                  <span className="navbar__user-avatar">{user.avatar}</span>
                ) : (
                  <UserIcon />
                )}
              </button>
              {isAuthenticated && userMenuOpen && (
                <div className="navbar__user-dropdown">
                  <div className="navbar__user-info">
                    <span className="navbar__user-name">{user.name}</span>
                    <span className="navbar__user-email">{user.email}</span>
                  </div>
                  <div className="navbar__user-divider" />
                  <Link to="/cart" className="navbar__user-item" id="nav-dropdown-cart">My Cart</Link>
                  <button className="navbar__user-item navbar__user-item--danger" onClick={logout} id="nav-logout-btn">
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button className="navbar__mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} id="nav-mobile-toggle">
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="navbar__mobile-menu">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="navbar__mobile-link">
                {link.label}
              </Link>
            ))}
            {!isAuthenticated && (
              <Link to="/auth" className="navbar__mobile-link navbar__mobile-link--cta">
                Sign In
              </Link>
            )}
          </div>
        )}
      </nav>
      <CartDrawer />
    </>
  );
}
