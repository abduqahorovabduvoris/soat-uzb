import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../App';

const FALLBACK_WATCH_IMG =
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80';

export default function Home({ products = [], onSelectWatch }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const secondsDeg = now.getSeconds() * 6;
  const minutesDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hoursDeg = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;

  const featuredProducts = products.slice(0, 6);

  return (
    <div className="home-page">
      <style>{`
        @keyframes heroFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-14px) rotate(1deg);
          }
        }

        @keyframes orbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes orbitSpinReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes shimmerSweep {
          0% {
            transform: translateX(-140%) skewX(-20deg);
          }
          100% {
            transform: translateX(260%) skewX(-20deg);
          }
        }

        @keyframes cardReveal {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .home-page {
          overflow-x: hidden;
        }

        /* HERO SECTION */
        .hero-section {
          position: relative;
          padding: 76px 0 90px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.14);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 48px;
        }

        .hero-content {
          animation: cardReveal 0.75s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 7px 16px;
          border-radius: 99px;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.28);
          color: var(--gold);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .kicker-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 10px var(--gold);
        }

        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.3rem, 4.5vw, 3.85rem);
          line-height: 1.14;
          font-weight: 800;
          margin-bottom: 20px;
          color: #f8fafc;
        }

        .hero-title span {
          display: block;
          background: linear-gradient(135deg, #fff4cc 0%, #d4af37 50%, #9b7414 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 560px;
          margin-bottom: 34px;
          line-height: 1.75;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 42px;
        }

        .hero-mini-metrics {
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .metric-item strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1.55rem;
          color: var(--gold);
        }

        .metric-item span {
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        /* HERO VISUAL + LIVE HOROLOGY DIAL */
        .hero-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 440px;
        }

        .orbit-ring-outer {
          position: absolute;
          width: 410px;
          height: 410px;
          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.28);
          animation: orbitSpin 45s linear infinite;
          pointer-events: none;
        }

        .orbit-ring-inner {
          position: absolute;
          width: 330px;
          height: 330px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.16);
          animation: orbitSpinReverse 30s linear infinite;
          pointer-events: none;
        }

        .hero-showcase-card {
          position: relative;
          z-index: 2;
          width: 320px;
          border-radius: 26px;
          padding: 16px;
          background: linear-gradient(165deg, rgba(24, 30, 46, 0.92), rgba(10, 13, 20, 0.96));
          border: 1px solid rgba(212, 175, 55, 0.35);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.75), 0 0 40px rgba(212, 175, 55, 0.12);
          animation: heroFloat 6s ease-in-out infinite;
        }

        .hero-showcase-img-wrap {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          height: 310px;
        }

        .hero-showcase-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .hero-showcase-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(8, 10, 15, 0.8);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: var(--gold);
          font-size: 0.72rem;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 99px;
          letter-spacing: 1px;
        }

        .hero-showcase-info {
          padding: 16px 6px 4px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .hero-showcase-info h4 {
          font-size: 0.98rem;
          color: #f8fafc;
        }

        .hero-showcase-info p {
          color: var(--gold);
          font-weight: 700;
          font-size: 0.92rem;
          margin-top: 2px;
        }

        /* FLOATING LIVE ANALOG CLOCK WIDGET */
        .live-clock-badge {
          position: absolute;
          bottom: 18px;
          left: -12px;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(13, 17, 26, 0.94);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(212, 175, 55, 0.42);
          padding: 10px 16px;
          border-radius: 18px;
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.65);
        }

        .analog-dial {
          position: relative;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 2px solid var(--gold);
          background: radial-gradient(circle, #181f30 0%, #090b10 100%);
        }

        .dial-center-dot {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 5px;
          height: 5px;
          background: var(--gold);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
        }

        .hand-hour,
        .hand-minute,
        .hand-second {
          position: absolute;
          bottom: 50%;
          left: 50%;
          transform-origin: bottom center;
          border-radius: 99px;
        }

        .hand-hour {
          width: 2.5px;
          height: 12px;
          background: #f8fafc;
          margin-left: -1.25px;
        }

        .hand-minute {
          width: 2px;
          height: 17px;
          background: var(--gold);
          margin-left: -1px;
        }

        .hand-second {
          width: 1px;
          height: 19px;
          background: #ef4444;
          margin-left: -0.5px;
        }

        /* FEATURES STRIP */
        .features-strip {
          padding: 54px 0;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .feature-pill {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 18px;
          padding: 24px 20px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .feature-pill:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.45);
        }

        .feature-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.25);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .feature-pill h3 {
          font-size: 1rem;
          margin-bottom: 6px;
          color: #f8fafc;
        }

        .feature-pill p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        /* SECTION HEADER */
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 38px;
          flex-wrap: wrap;
        }

        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.7rem, 3vw, 2.4rem);
          margin-top: 10px;
          color: #f8fafc;
        }

        .section-desc {
          color: var(--text-secondary);
          max-width: 520px;
          font-size: 0.95rem;
          margin-top: 6px;
        }

        /* FEATURED WATCHES GRID */
        .collection-section {
          padding: 40px 0 80px;
        }

        .watch-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .watch-card {
          position: relative;
          background: linear-gradient(180deg, #151b29 0%, #0f131d 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 22px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease,
                      box-shadow 0.35s ease;
          animation: cardReveal 0.6s ease both;
        }

        .watch-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.55);
          box-shadow: 0 22px 45px rgba(0, 0, 0, 0.65), 0 0 25px rgba(212, 175, 55, 0.12);
        }

        .watch-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.06),
            transparent
          );
          transform: translateX(-140%) skewX(-20deg);
          pointer-events: none;
          z-index: 3;
        }

        .watch-card:hover::before {
          animation: shimmerSweep 0.9s ease;
        }

        .watch-img-box {
          position: relative;
          height: 250px;
          overflow: hidden;
          background: #0a0d14;
        }

        .watch-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .watch-card:hover .watch-img-box img {
          transform: scale(1.08);
        }

        .watch-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          background: rgba(8, 10, 15, 0.82);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: var(--gold);
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 11px;
          border-radius: 99px;
        }

        .watch-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .watch-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          color: #f8fafc;
          margin-bottom: 8px;
        }

        .watch-note {
          color: var(--text-secondary);
          font-size: 0.87rem;
          line-height: 1.6;
          margin-bottom: 20px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .watch-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .watch-price-label {
          display: block;
          font-size: 0.72rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        .watch-price {
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--gold);
        }

        /* LUXURY BANNER */
        .craft-banner {
          background: linear-gradient(135deg, #151b29 0%, #0c0f17 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 28px;
          padding: 48px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 36px;
          position: relative;
          overflow: hidden;
        }

        .craft-banner h2 {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 2.8vw, 2.25rem);
          margin: 12px 0 14px;
        }

        .craft-banner p {
          color: var(--text-secondary);
          margin-bottom: 26px;
          max-width: 540px;
        }

        .craft-specs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .spec-box {
          background: rgba(8, 10, 15, 0.65);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 16px;
          padding: 18px;
        }

        .spec-box strong {
          display: block;
          color: var(--gold);
          font-family: var(--font-display);
          font-size: 1.15rem;
          margin-bottom: 4px;
        }

        .spec-box span {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .hero-grid,
          .craft-banner {
            grid-template-columns: 1fr;
          }
          .watch-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .watch-grid,
          .features-grid,
          .craft-specs {
            grid-template-columns: 1fr;
          }
          .orbit-ring-outer {
            width: 310px;
            height: 310px;
          }
          .orbit-ring-inner {
            width: 250px;
            height: 250px;
          }
          .hero-showcase-card {
            width: 100%;
            max-width: 310px;
          }
          .live-clock-badge {
            left: 8px;
            bottom: 8px;
          }
          .craft-banner {
            padding: 28px 22px;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="kicker-dot" />
              SOAT uzb • Eksklyuziv Kolleksiya
            </div>

            <h1 className="hero-title">
              Vaqtni San’at Darajasida
              <span>His Qiling</span>
            </h1>

            <p className="hero-subtitle">
              Shveytsariya aniqligi va zamonaviy hashamat uyg‘unligi. <strong>SOAT uzb</strong> butikida har bir model sinchkovlik bilan tanlangan mexanizm, sapfir oyna va rasmiy kafolat bilan taqdim etiladi.
            </p>

            <div className="hero-cta-group">
              <Link to="/catalog" className="btn-gold">
                Katalogni ko‘rish ({products.length})
              </Link>
              <Link to="/services" className="btn-outline-gold">
                Servis va ustaxona
              </Link>
            </div>

            <div className="hero-mini-metrics">
              <div className="metric-item">
                <strong>100%</strong>
                <span>Original mexanizm</span>
              </div>
              <div className="metric-item">
                <strong>2 Yil</strong>
                <span>Rasmiy kafolat</span>
              </div>
              <div className="metric-item">
                <strong>24 Soat</strong>
                <span>Toshkent bo‘ylab yetkazish</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit-ring-outer" />
            <div className="orbit-ring-inner" />

            {featuredProducts[0] && (
              <div className="hero-showcase-card">
                <div className="hero-showcase-img-wrap">
                  <span className="hero-showcase-tag">FLAGMAN MODEL</span>
                  <img
                    src={featuredProducts[0].rasmi}
                    alt={featuredProducts[0].nomi}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_WATCH_IMG;
                    }}
                  />
                </div>
                <div className="hero-showcase-info">
                  <div>
                    <h4>{featuredProducts[0].nomi}</h4>
                    <p>{formatPrice(featuredProducts[0].narxi)}</p>
                  </div>
                  <button
                    className="btn-gold"
                    style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                    onClick={() => onSelectWatch(featuredProducts[0])}
                  >
                    Olish
                  </button>
                </div>
              </div>
            )}

            {/* JONLI YURUVCHI SOAT WIDGETI */}
            <div className="live-clock-badge">
              <div className="analog-dial">
                <div
                  className="hand-hour"
                  style={{ transform: `rotate(${hoursDeg}deg)` }}
                />
                <div
                  className="hand-minute"
                  style={{ transform: `rotate(${minutesDeg}deg)` }}
                />
                <div
                  className="hand-second"
                  style={{ transform: `rotate(${secondsDeg}deg)` }}
                />
                <div className="dial-center-dot" />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--gold)', fontWeight: 700, letterSpacing: '1px' }}>
                  TOSHKENT VAQTI
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                  {now.toLocaleTimeString('uz-UZ', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AFZALLIKLAR */}
      <section className="features-strip">
        <div className="container features-grid">
          <div className="feature-pill">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3>Rasmiy Kafolat</h3>
            <p>Har bir soat uchun 24 oylik servis va mexanizm kafolati hujjati beriladi.</p>
          </div>

          <div className="feature-pill">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3>Sapfir Oyna</h3>
            <p>Tirnalishga o‘ta chidamli anti-reflektiv sapfir kristall bilan himoyalangan.</p>
          </div>

          <div className="feature-pill">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <h3>Bepul Yetkazish</h3>
            <p>Toshkent shahri ichida 2 soatda, viloyatlarga esa 1-2 kunda xavfsiz yetkazamiz.</p>
          </div>

          <div className="feature-pill">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3>Usta Nazorati</h3>
            <p>Sotuvdan oldin har bir model maxsus xronograf uskunasida tekshiruvdan o‘tadi.</p>
          </div>
        </div>
      </section>

      {/* SARALANGAN SOATLAR KOLLEKSIYASI */}
      <section className="collection-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="gold-badge">SOAT uzb • TANLOV</span>
              <h2 className="section-title">Saralangan Kolleksiya</h2>
              <p className="section-desc">
                Admin panel orqali yangilangan eng so‘nggi va ommabop qo‘l soatlari to‘plami.
              </p>
            </div>
            <Link to="/catalog" className="btn-outline-gold">
              Barcha soatlarni ko‘rish →
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'var(--bg-card)',
                borderRadius: '20px',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h3>Hozircha katalogda mahsulot yo‘q</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
                Admin panelga kirib yangi soat qo‘shishingiz mumkin.
              </p>
            </div>
          ) : (
            <div className="watch-grid">
              {featuredProducts.map((watch, index) => (
                <article
                  key={watch.id}
                  className="watch-card"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="watch-img-box">
                    <span className="watch-badge">SOAT uzb</span>
                    <img
                      src={watch.rasmi}
                      alt={watch.nomi}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_WATCH_IMG;
                      }}
                    />
                  </div>

                  <div className="watch-body">
                    <h3 className="watch-title">{watch.nomi}</h3>
                    <p className="watch-note">{watch.izoh}</p>

                    <div className="watch-footer">
                      <div>
                        <span className="watch-price-label">Narxi</span>
                        <span className="watch-price">{formatPrice(watch.narxi)}</span>
                      </div>
                      <button
                        className="btn-gold"
                        style={{ padding: '10px 16px', fontSize: '0.84rem' }}
                        onClick={() => onSelectWatch(watch)}
                      >
                        Buyurtma
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BREND VA MEXANIZM BANNERI */}
      <section className="container">
        <div className="craft-banner">
          <div>
            <span className="gold-badge">MUKAMMAL MUHANDISLIK</span>
            <h2>Har bir detalda aniqlik va maqom</h2>
            <p>
              SOAT uzb do‘konidagi modellar 316L tibbiy po‘lat, tabiiy charm kamarlar va suv o‘tkazmaydigan muhrlangan korpuslar bilan jihozlangan. O‘zingiz yoki yaqinlaringiz uchun unutilmas sovg‘a tanlang.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn-gold">
                Brend tarixi bilan tanishish
              </Link>
              <Link to="/contact" className="btn-outline-gold">
                Butik manzili
              </Link>
            </div>
          </div>

          <div className="craft-specs">
            <div className="spec-box">
              <strong>316L Po‘lat</strong>
              <span>Zanglamaydigan va allergiya chaqirmaydigan korpus</span>
            </div>
            <div className="spec-box">
              <strong>10 ATM / 20 ATM</strong>
              <span>Suv va bosimga yuqori darajadagi himoya</span>
            </div>
            <div className="spec-box">
              <strong>Swiss & Japan</strong>
              <span>Ishonchli kvarts va avtomatik kalibrlar</span>
            </div>
            <div className="spec-box">
              <strong>VIP Qadoq</strong>
              <span>Maxsus yog‘och quti va sertifikat bilan</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}