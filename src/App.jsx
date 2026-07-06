import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';

function ScrollToTop() {
  const { pathname } = { pathname: window.location.pathname };
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="page-wrapper">
            <Navbar />
            <main className="page-content">
              <Routes>
                <Route path="/"               element={<Home />} />
                <Route path="/products"       element={<ProductListing />} />
                <Route path="/products/:id"   element={<ProductDetail />} />
                <Route path="/cart"           element={<Cart />} />
                <Route path="/checkout"       element={<Checkout />} />
                <Route path="/auth"           element={<Auth />} />
                <Route path="*"              element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
