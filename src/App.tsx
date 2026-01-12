import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { EarnWithUs } from './pages/EarnWithUs';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Admin } from './pages/Admin';
import { MyOrders } from './pages/MyOrders';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<any>(null);

  const navigate = (page: string, data?: any) => {
    setCurrentPage(page);
    setPageData(data || null);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'products':
        return <Products onNavigate={navigate} initialCategory={pageData?.category} />;
      case 'product-details':
        return <ProductDetails slug={pageData?.slug} onNavigate={navigate} />;
      case 'cart':
        return <Cart onNavigate={navigate} />;
      case 'checkout':
        return <Checkout onNavigate={navigate} />;
      case 'earn':
        return <EarnWithUs onNavigate={navigate} />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login onNavigate={navigate} />;
      case 'register':
        return <Register onNavigate={navigate} />;
      case 'admin':
        return <Admin onNavigate={navigate} />;
      case 'my-orders':
        return <MyOrders onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  const showNavbarAndFooter = currentPage !== 'admin';

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          {showNavbarAndFooter && <Navbar onNavigate={navigate} currentPage={currentPage} />}
          {renderPage()}
          {showNavbarAndFooter && <Footer />}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
