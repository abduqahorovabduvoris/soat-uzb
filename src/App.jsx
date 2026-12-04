import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const STORAGE_KEY = 'soat_uzb_products_v1';
const ADMIN_AUTH_KEY = 'soat_uzb_admin_auth';

export const DEFAULT_WATCHES = [
  {
    id: 101,
    nomi: 'SOAT uzb Royal Chronograph Gold',
    narxi: 6450000,
    rasmi:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    izoh:
      'Shveytsariya kvarts mexanizmi, sapfir oyna, 18K oltin rangli zanglamas po‘lat korpus va 100M suvga chidamlilik.',
  },
  {
    id: 102,
    nomi: 'SOAT uzb Obsidian Automatic',
    narxi: 8900000,
    rasmi:
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80',
    izoh:
      'O‘z-o‘zidan quvvatlanuvchi mexanik kalibr, shaffof orqa qopqoq va Italiya tabiiy charm kamari.',
  },
  {
    id: 103,
    nomi: 'SOAT uzb Tashkent Heritage Classic',
    narxi: 4200000,
    rasmi:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
    izoh:
      'Minimalist klassik dizayn, ultra-yupqa 7mm korpus va tirnalishga chidamli mineral-sapfir qoplama.',
  },
  {
    id: 104,
    nomi: 'SOAT uzb Registon Skeleton Tourbillon',
    narxi: 12500000,
    rasmi:
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=900&q=80',
    izoh:
      'Ochiq mexanizmli eksklyuziv kolleksiya, 48 soatlik quvvat zaxirasi va qo‘lda yig‘ilgan detallar.',
  },
  {
    id: 105,
    nomi: 'SOAT uzb Nautica Diver Pro',
    narxi: 5750000,
    rasmi:
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=80',
    izoh:
      '200 metrgacha suv o‘tkazmaydigan professional dayver modeli, keramik bezel va tungi fosforli strelkalar.',
  },
  {
    id: 106,
    nomi: 'SOAT uzb Emerald Lady Diamond',
    narxi: 5100000,
    rasmi:
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80',
    izoh:
      'Ayollar uchun nafis kolleksiya, sadaf siferblat va zarhal qoplamali Milanese po‘lat bilaguzuk.',
  },
];

export const formatPrice = (price) => {
  return Number(price || 0).toLocaleString('uz-UZ') + " so'm";
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function ProtectedAdminRoute({ isAdmin, onRequireLogin, children }) {
  useEffect(() => {
    if (!isAdmin) {
      onRequireLogin();
    }
  }, [isAdmin, onRequireLogin]);

  if (!isAdmin) {
    return (
      <div className="protected-fallback">
        <div className="protected-card">
          <span className="gold-badge">XAVFSIZ HUDUD</span>
          <h2>Admin panelga kirish talab etiladi</h2>
          <p>
            Mahsulotlarni boshqarish uchun avval tizimga admin sifatida kiring.
          </p>
          <button className="btn-gold" onClick={onRequireLogin}>
            Login oynasini ochish
          </button>
        </div>
      </div>
    );
  }

  return children;
}

function AppContent() {
  const navigate = useNavigate();

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error('LocalStorage o‘qishda xatolik:', err);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WATCHES));
    return DEFAULT_WATCHES;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [shakeModal, setShakeModal] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (err) {
      console.error('LocalStorage saqlashda xatolik:', err);
    }
  }, [products]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginInput.trim() === 'salom' && passwordInput === '0000') {
      setIsAdmin(true);
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      setLoginError('');
      setLoginInput('');
      setPasswordInput('');
      setIsLoginModalOpen(false);
      setMobileMenuOpen(false);
      navigate('/admin');
    } else {
      setLoginError("Login yoki parol noto'g'ri! Qaytadan urinib ko'ring.");
      setShakeModal(true);
      setTimeout(() => setShakeModal(false), 500);
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem(ADMIN_AUTH_KEY);
    navigate('/');
  };

  const handleQuickOrder = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setCustomerName('');
      setCustomerPhone('');
      setSelectedWatch(null);
    }, 2200);
  };

  return (
    <div className="soat-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        :root {
          --bg-main: #080a0f;
          --bg-surface: #10141e;
          --bg-card: #141926;
          --gold: #d4af37;
          --gold-hover: #e7c655;
          --gold-soft: rgba(212, 175, 55, 0.14);
          --border-subtle: rgba(212, 175, 55, 0.22);
          --text-primary: #f8fafc;
          --text-secondary: #94a3b8;
          --danger: #ef4444;
          --success: #10b981;
          --font-display: 'Cinzel', serif;
          --font-sans: 'Plus Jakarta Sans', sans-serif;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--bg-main);
          color: var(--text-primary);
          font-family: var(--font-sans);
          overflow-x: hidden;
          line-height: 1.6;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #080a0f;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #8c6d1f, #d4af37);
          border-radius: 99px;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalPop {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(16px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes shakeAnim {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-10px); }
          40% { transform: translateX(10px); }
          60% { transform: translateX(-7px); }
          80% { transform: translateX(7px); }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 18px rgba(212, 175, 55, 0.25); }
          50% { box-shadow: 0 0 32px rgba(212, 175, 55, 0.55); }
        }

        .soat-app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(circle at 15% 10%, rgba(212, 175, 55, 0.06), transparent 35%),
            radial-gradient(circle at 85% 80%, rgba(212, 175, 55, 0.05), transparent 40%),
            var(--bg-main);
        }

        .container {
          width: 100%;
          max-width: 1260px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* NAVBAR */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 900;
          background: rgba(8, 10, 15, 0.85);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--border-subtle);
          transition: all 0.3s ease;
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--text-primary);
        }

        .brand-emblem {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1.5px solid var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          background: radial-gradient(circle, rgba(212,175,55,0.2), transparent);
          animation: pulseGlow 4s infinite ease-in-out;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #fff6d6 0%, #d4af37 55%, #a17c1a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-sub {
          font-size: 0.68rem;
          letter-spacing: 3px;
          color: var(--text-secondary);
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .nav-item {
          position: relative;
          text-decoration: none;
          color: var(--text-secondary);
          font-size: 0.94rem;
          font-weight: 500;
          padding: 6px 0;
          transition: color 0.3s ease;
        }

        .nav-item::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 2px;
          background: linear-gradient(90deg, var(--gold), #fff1b8);
          transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-item:hover,
        .nav-item.active {
          color: var(--text-primary);
        }

        .nav-item.active::after,
        .nav-item:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-gold {
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #090b10;
          border: none;
          padding: 11px 22px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(212, 175, 55, 0.35);
          filter: brightness(1.06);
        }

        .btn-outline-gold {
          background: rgba(212, 175, 55, 0.08);
          color: var(--gold);
          border: 1px solid var(--border-subtle);
          padding: 10px 18px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.25s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .btn-outline-gold:hover {
          background: var(--gold);
          color: #080a0f;
          transform: translateY(-2px);
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: 1px solid var(--border-subtle);
          color: var(--gold);
          width: 42px;
          height: 42px;
          border-radius: 10px;
          font-size: 1.3rem;
          cursor: pointer;
        }

        .main-content {
          flex: 1;
        }

        /* PROTECTED ROUTE FALLBACK */
        .protected-fallback {
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .protected-card {
          max-width: 440px;
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          padding: 36px;
          text-align: center;
          animation: fadeUp 0.5s ease;
        }

        .protected-card h2 {
          font-family: var(--font-display);
          margin: 14px 0 10px;
          font-size: 1.5rem;
        }

        .protected-card p {
          color: var(--text-secondary);
          margin-bottom: 24px;
          font-size: 0.95rem;
        }

        .gold-badge {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 99px;
          background: var(--gold-soft);
          border: 1px solid var(--border-subtle);
          color: var(--gold);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* MODALS (LOGIN + QUICK ORDER) */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(3, 5, 9, 0.82);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeUp 0.25s ease;
        }

        .modal-box {
          width: 100%;
          max-width: 430px;
          background: linear-gradient(160deg, #161c2b 0%, #0d1018 100%);
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 22px;
          padding: 32px;
          position: relative;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.75);
          animation: modalPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .modal-box.shake {
          animation: shakeAnim 0.45s ease;
        }

        .modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .modal-close:hover {
          background: var(--danger);
          color: #fff;
          border-color: var(--danger);
        }

        .modal-title {
          font-family: var(--font-display);
          font-size: 1.55rem;
          margin: 12px 0 6px;
          color: var(--text-primary);
        }

        .modal-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 22px;
        }

        .form-group {
          margin-bottom: 16px;
          text-align: left;
        }

        .form-label {
          display: block;
          font-size: 0.84rem;
          font-weight: 600;
          color: #cbd5e1;
          margin-bottom: 7px;
        }

        .form-input {
          width: 100%;
          padding: 12px 15px;
          border-radius: 11px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(8, 10, 15, 0.75);
          color: var(--text-primary);
          font-size: 0.95rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .form-input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.16);
        }

        .password-wrap {
          position: relative;
        }

        .toggle-pass-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--gold);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
        }

        .error-alert {
          background: rgba(239, 68, 68, 0.14);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 0.85rem;
          margin-bottom: 16px;
        }

        .success-alert {
          background: rgba(16, 185, 129, 0.14);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #6ee7b7;
          padding: 14px;
          border-radius: 12px;
          text-align: center;
          font-weight: 600;
        }

        /* QUICK ORDER WATCH PREVIEW */
        .quick-watch-preview {
          display: flex;
          gap: 14px;
          align-items: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          padding: 12px;
          border-radius: 14px;
          margin-bottom: 18px;
        }

        .quick-watch-preview img {
          width: 72px;
          height: 72px;
          object-fit: cover;
          border-radius: 10px;
        }

        /* FOOTER */
        .footer {
          background: #05070a;
          border-top: 1px solid var(--border-subtle);
          padding: 60px 0 28px;
          margin-top: 80px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 36px;
          margin-bottom: 42px;
        }

        .footer-desc {
          color: var(--text-secondary);
          font-size: 0.92rem;
          margin-top: 14px;
          max-width: 320px;
        }

        .footer-heading {
          font-family: var(--font-display);
          color: var(--gold);
          font-size: 1rem;
          margin-bottom: 16px;
          letter-spacing: 1px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }

        .footer-links a:hover {
          color: var(--gold);
          padding-left: 5px;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          padding-top: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        @media (max-width: 960px) {
          .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: rgba(8, 10, 15, 0.97);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 28px;
            gap: 20px;
            border-bottom: 1px solid var(--border-subtle);
            transform: translateY(-130%);
            opacity: 0;
            pointer-events: none;
            transition: all 0.35s ease;
          }

          .nav-links.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }

          .mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .brand-title {
            font-size: 1.15rem;
          }
        }
      `}</style>

      <ScrollToTop />

      {/* NAVBAR */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <div className="brand-emblem">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 14" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-title">SOAT uzb</span>
              <span className="brand-sub">Luxury Horology</span>
            </div>
          </Link>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <NavLink to="/" end className="nav-item" onClick={() => setMobileMenuOpen(false)}>
              Bosh sahifa
            </NavLink>
            <NavLink to="/catalog" className="nav-item" onClick={() => setMobileMenuOpen(false)}>
              Katalog
            </NavLink>
            <NavLink to="/about" className="nav-item" onClick={() => setMobileMenuOpen(false)}>
              Biz haqimizda
            </NavLink>
            <NavLink to="/services" className="nav-item" onClick={() => setMobileMenuOpen(false)}>
              Xizmatlar
            </NavLink>
            <NavLink to="/contact" className="nav-item" onClick={() => setMobileMenuOpen(false)}>
              Aloqa
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin" className="nav-item" onClick={() => setMobileMenuOpen(false)}>
                Admin Panel
              </NavLink>
            )}
          </nav>

          <div className="nav-actions">
            {isAdmin ? (
              <Link to="/admin" className="btn-gold">
                Admin Panel
              </Link>
            ) : (
              <button
                className="btn-outline-gold"
                onClick={() => {
                  setLoginError('');
                  setIsLoginModalOpen(true);
                }}
              >
                Kirish
              </button>
            )}

            <button
              className="mobile-toggle"
              aria-label="Menyu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* 5 LANDING SAHIFALAR + 1 ADMIN SAHIFA */}
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home products={products} onSelectWatch={setSelectedWatch} />}
          />
          <Route
            path="/catalog"
            element={<Catalog products={products} onSelectWatch={setSelectedWatch} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute
                isAdmin={isAdmin}
                onRequireLogin={() => setIsLoginModalOpen(true)}
              >
                <Admin
                  products={products}
                  setProducts={setProducts}
                  defaultProducts={DEFAULT_WATCHES}
                  onLogout={handleLogout}
                />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-logo">
                <div className="brand-emblem">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15 14" />
                  </svg>
                </div>
                <div className="brand-text">
                  <span className="brand-title">SOAT uzb</span>
                  <span className="brand-sub">Tashkent • Since 2016</span>
                </div>
              </div>
              <p className="footer-desc">
                O‘zbekistondagi premium va klassik qo‘l soatlari butiki. Har bir soniya qadrini biladigan insonlar uchun eksklyuziv tanlov.
              </p>
            </div>

            <div>
              <h4 className="footer-heading">Sahifalar</h4>
              <ul className="footer-links">
                <li><Link to="/">Bosh sahifa</Link></li>
                <li><Link to="/catalog">Soatlar katalogi</Link></li>
                <li><Link to="/about">Biz haqimizda</Link></li>
                <li><Link to="/services">Servis va ta’mirlash</Link></li>
                <li><Link to="/contact">Bog‘lanish</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Xizmatlar</h4>
              <ul className="footer-links">
                <li><Link to="/services">Mexanizm diagnostikasi</Link></li>
                <li><Link to="/services">Sapfir oyna almashtirish</Link></li>
                <li><Link to="/services">Charm kamar tikish</Link></li>
                <li><Link to="/services">2 yillik rasmiy kafolat</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Butik manzili</h4>
              <ul className="footer-links">
                <li>Toshkent sh., Shayxontohur tumani, Navoiy ko‘chasi 24</li>
                <li>Har kuni: 10:00 — 21:00</li>
                <li>+998 (71) 200-88-99</li>
                <li>info@soatuzb.uz</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SOAT uzb. Barcha huquqlar himoyalangan.</span>
            <span>Original soatlar & Rasmiy kafolat</span>
          </div>
        </div>
      </footer>

      {/* ADMIN LOGIN MODAL */}
      {isLoginModalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsLoginModalOpen(false);
          }}
        >
          <div className={`modal-box ${shakeModal ? 'shake' : ''}`}>
            <button
              className="modal-close"
              onClick={() => setIsLoginModalOpen(false)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="gold-badge">SOAT uzb • ADMIN</span>
            <h3 className="modal-title">Boshqaruv paneliga kirish</h3>
            <p className="modal-subtitle">
              Mahsulotlar bazasini tahrirlash uchun login va parolni kiriting.
            </p>

            {loginError && <div className="error-alert">{loginError}</div>}

            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label className="form-label">Login</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Loginni kiriting..."
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Parol</label>
                <div className="password-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Parolni kiriting..."
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-pass-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? 'Yashirish' : "Ko'rish"}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '8px' }}>
                Tizimga kirish
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TEZKOR BUYURTMA / BATAFSIL KO'RISH MODALI */}
      {selectedWatch && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedWatch(null);
          }}
        >
          <div className="modal-box" style={{ maxWidth: '480px' }}>
            <button
              className="modal-close"
              onClick={() => setSelectedWatch(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="gold-badge">SOAT uzb • BUYURTMA</span>
            <h3 className="modal-title" style={{ fontSize: '1.3rem' }}>
              {selectedWatch.nomi}
            </h3>

            <div className="quick-watch-preview">
              <img src={selectedWatch.rasmi} alt={selectedWatch.nomi} />
              <div>
                <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '1.05rem' }}>
                  {formatPrice(selectedWatch.narxi)}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginTop: '4px' }}>
                  {selectedWatch.izoh}
                </p>
              </div>
            </div>

            {orderSuccess ? (
              <div className="success-alert">
                Buyurtmangiz qabul qilindi! Operatorimiz 10 daqiqada bog‘lanadi.
              </div>
            ) : (
              <form onSubmit={handleQuickOrder}>
                <div className="form-group">
                  <label className="form-label">Ismingiz</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Sardor"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Telefon raqamingiz</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                  Buyurtma berish
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}