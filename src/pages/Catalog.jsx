import React, { useState, useMemo } from 'react';
import { formatPrice } from '../App';

const FALLBACK_WATCH_IMG =
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80';

const PRICE_TIERS = [
  { id: 'all', label: 'Barcha modellar' },
  { id: 'under-5m', label: '5 mln gacha' },
  { id: '5m-8m', label: '5 — 8 mln' },
  { id: 'over-8m', label: '8 mln dan yuqori' },
];

export default function Catalog({ products = [], onSelectWatch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceTier, setPriceTier] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [detailWatch, setDetailWatch] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const nameMatch = (item.nomi || '').toLowerCase().includes(query);
      const descMatch = (item.izoh || '').toLowerCase().includes(query);
      const matchesSearch = !query || nameMatch || descMatch;

      const price = Number(item.narxi) || 0;
      let matchesTier = true;
      if (priceTier === 'under-5m') matchesTier = price < 5000000;
      else if (priceTier === '5m-8m') matchesTier = price >= 5000000 && price <= 8000000;
      else if (priceTier === 'over-8m') matchesTier = price > 8000000;

      return matchesSearch && matchesTier;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => Number(a.narxi) - Number(b.narxi));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => Number(b.narxi) - Number(a.narxi));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => (a.nomi || '').localeCompare(b.nomi || ''));
    }

    return sorted;
  }, [products, searchQuery, priceTier, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setPriceTier('all');
    setSortBy('default');
  };

  return (
    <div className="catalog-page">
      <style>{`
        @keyframes catalogFadeIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cardSweep {
          0% {
            transform: translateX(-140%) skewX(-22deg);
          }
          100% {
            transform: translateX(260%) skewX(-22deg);
          }
        }

        @keyframes detailZoom {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(14px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .catalog-page {
          padding-bottom: 40px;
        }

        /* HEADER BANNER */
        .catalog-header {
          padding: 64px 0 42px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.14);
          background: radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.09), transparent 65%);
          text-align: center;
        }

        .catalog-header-inner {
          max-width: 720px;
          margin: 0 auto;
          animation: catalogFadeIn 0.6s ease;
        }

        .catalog-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          margin: 14px 0 12px;
          color: #f8fafc;
        }

        .catalog-title span {
          background: linear-gradient(135deg, #fff5cf 0%, #d4af37 55%, #9d7615 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .catalog-subtitle {
          color: var(--text-secondary);
          font-size: 0.98rem;
          line-height: 1.7;
        }

        /* FILTER & SEARCH TOOLBAR */
        .catalog-toolbar-wrap {
          margin-top: -26px;
          position: relative;
          z-index: 10;
        }

        .catalog-toolbar {
          background: rgba(18, 23, 35, 0.92);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(212, 175, 55, 0.28);
          border-radius: 22px;
          padding: 20px 24px;
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .toolbar-top-row {
          display: grid;
          grid-template-columns: 1.5fr 0.8fr auto;
          gap: 14px;
          align-items: center;
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 15px;
          color: var(--gold);
          pointer-events: none;
          display: flex;
        }

        .search-input {
          width: 100%;
          padding: 12px 40px 12px 44px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(8, 10, 15, 0.8);
          color: var(--text-primary);
          font-size: 0.94rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .search-input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
        }

        .clear-search-btn {
          position: absolute;
          right: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: none;
          color: var(--text-secondary);
          width: 24px;
          height: 24px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 0.78rem;
          transition: all 0.2s ease;
        }

        .clear-search-btn:hover {
          background: var(--gold);
          color: #080a0f;
        }

        .sort-select {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(8, 10, 15, 0.85);
          color: var(--text-primary);
          font-size: 0.92rem;
          font-family: inherit;
          outline: none;
          cursor: pointer;
          transition: border-color 0.25s ease;
        }

        .sort-select:focus {
          border-color: var(--gold);
        }

        .results-counter {
          padding: 10px 16px;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.22);
          color: var(--gold);
          font-size: 0.86rem;
          font-weight: 700;
          white-space: nowrap;
          text-align: center;
        }

        .tier-pills-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .tier-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .tier-pill {
          padding: 8px 16px;
          border-radius: 99px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-secondary);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .tier-pill:hover {
          border-color: rgba(212, 175, 55, 0.45);
          color: #f8fafc;
        }

        .tier-pill.active {
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #080a0f;
          border-color: transparent;
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
        }

        .reset-link-btn {
          background: none;
          border: none;
          color: var(--gold);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
        }

        /* CATALOG GRID */
        .catalog-grid-section {
          padding-top: 44px;
        }

        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .cat-card {
          position: relative;
          background: linear-gradient(180deg, #161c2b 0%, #0e121b 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 22px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease,
                      box-shadow 0.35s ease;
          animation: catalogFadeIn 0.55s ease both;
        }

        .cat-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.55);
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.65), 0 0 24px rgba(212, 175, 55, 0.12);
        }

        .cat-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent);
          transform: translateX(-140%) skewX(-22deg);
          pointer-events: none;
        }

        .cat-card:hover::after {
          animation: cardSweep 0.85s ease;
        }

        .cat-img-wrap {
          position: relative;
          height: 265px;
          overflow: hidden;
          background: #090c12;
          cursor: pointer;
        }

        .cat-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .cat-card:hover .cat-img-wrap img {
          transform: scale(1.08);
        }

        .cat-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(8, 10, 15, 0.78) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 16px;
        }

        .cat-card:hover .cat-img-overlay {
          opacity: 1;
        }

        .quick-inspect-chip {
          background: rgba(15, 19, 29, 0.9);
          border: 1px solid var(--gold);
          color: var(--gold);
          padding: 7px 16px;
          border-radius: 99px;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .cat-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .cat-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          color: #f8fafc;
          margin-bottom: 8px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .cat-title:hover {
          color: var(--gold);
        }

        .cat-desc {
          color: var(--text-secondary);
          font-size: 0.88rem;
          line-height: 1.6;
          margin-bottom: 20px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cat-price-row {
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 14px;
        }

        .cat-price-label {
          font-size: 0.72rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
        }

        .cat-price-val {
          font-size: 1.12rem;
          font-weight: 700;
          color: var(--gold);
        }

        .cat-actions {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 10px;
        }

        /* EMPTY STATE */
        .empty-catalog {
          text-align: center;
          padding: 70px 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 24px;
          animation: catalogFadeIn 0.4s ease;
        }

        .empty-catalog h3 {
          font-family: var(--font-display);
          font-size: 1.45rem;
          margin-bottom: 8px;
        }

        .empty-catalog p {
          color: var(--text-secondary);
          margin-bottom: 22px;
        }

        /* DETAIL MODAL */
        .detail-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1150;
          background: rgba(3, 5, 9, 0.84);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .detail-card {
          width: 100%;
          max-width: 780px;
          background: linear-gradient(155deg, #171e2e 0%, #0c0f17 100%);
          border: 1px solid rgba(212, 175, 55, 0.38);
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.8);
          animation: detailZoom 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .detail-img-side {
          min-height: 360px;
          background: #080a0f;
        }

        .detail-img-side img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .detail-info-side {
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .detail-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          margin: 12px 0 10px;
          color: #f8fafc;
        }

        .detail-price {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--gold);
          margin-bottom: 16px;
        }

        .detail-desc {
          color: #cbd5e1;
          font-size: 0.93rem;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .detail-perks {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 0.84rem;
          color: var(--text-secondary);
          padding: 14px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.16);
          margin-bottom: 22px;
        }

        @media (max-width: 1024px) {
          .catalog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .toolbar-top-row {
            grid-template-columns: 1fr 1fr;
          }
          .results-counter {
            grid-column: span 2;
          }
        }

        @media (max-width: 720px) {
          .detail-card {
            grid-template-columns: 1fr;
            max-height: 90vh;
            overflow-y: auto;
          }
          .detail-img-side {
            min-height: 240px;
            max-height: 260px;
          }
        }

        @media (max-width: 600px) {
          .catalog-grid,
          .toolbar-top-row {
            grid-template-columns: 1fr;
          }
          .results-counter {
            grid-column: span 1;
          }
        }
      `}</style>

      {/* HEADER */}
      <section className="catalog-header">
        <div className="container catalog-header-inner">
          <span className="gold-badge">SOAT uzb • RASMIY KATALOG</span>
          <h1 className="catalog-title">
            Premium Qo‘l Soatlari <span>To‘plami</span>
          </h1>
          <p className="catalog-subtitle">
            Klassik mexanika, xronograf va zamonaviy sport modellari. O‘zingizga mos modelni nomi yoki narxi bo‘yicha tezda toping.
          </p>
        </div>
      </section>

      {/* SEARCH & FILTER TOOLBAR */}
      <div className="container catalog-toolbar-wrap">
        <div className="catalog-toolbar">
          <div className="toolbar-top-row">
            <div className="search-box">
              <span className="search-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="text"
                className="search-input"
                placeholder="Soat nomi yoki xususiyati bo‘yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Tozalash"
                >
                  ✕
                </button>
              )}
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Saralash"
            >
              <option value="default">Saralash: Tavsiya etilgan</option>
              <option value="price-asc">Narx: Arzonidan qimmatiga</option>
              <option value="price-desc">Narx: Qimmatidan arzoniga</option>
              <option value="name-asc">Nomi: A dan Z gacha</option>
            </select>

            <div className="results-counter">
              Topildi: {filteredProducts.length} ta soat
            </div>
          </div>

          <div className="tier-pills-row">
            <div className="tier-pills">
              {PRICE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  className={`tier-pill ${priceTier === tier.id ? 'active' : ''}`}
                  onClick={() => setPriceTier(tier.id)}
                >
                  {tier.label}
                </button>
              ))}
            </div>

            {(searchQuery || priceTier !== 'all' || sortBy !== 'default') && (
              <button type="button" className="reset-link-btn" onClick={resetFilters}>
                Filtrlarni tozalash
              </button>
            )}
          </div>
        </div>
      </div>

      {/* WATCHES GRID */}
      <section className="container catalog-grid-section">
        {filteredProducts.length === 0 ? (
          <div className="empty-catalog">
            <h3>So‘rovingiz bo‘yicha soat topilmadi</h3>
            <p>
              Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha modellarni ko‘rish uchun filtrlarni tozalang.
            </p>
            <button type="button" className="btn-gold" onClick={resetFilters}>
              Barcha soatlarni ko‘rsatish
            </button>
          </div>
        ) : (
          <div className="catalog-grid">
            {filteredProducts.map((watch, idx) => (
              <article
                key={watch.id}
                className="cat-card"
                style={{ animationDelay: `${(idx % 6) * 0.07}s` }}
              >
                <div className="cat-img-wrap" onClick={() => setDetailWatch(watch)}>
                  <img
                    src={watch.rasmi}
                    alt={watch.nomi}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_WATCH_IMG;
                    }}
                  />
                  <div className="cat-img-overlay">
                    <span className="quick-inspect-chip">Batafsil ko‘rish</span>
                  </div>
                </div>

                <div className="cat-body">
                  <h3 className="cat-title" onClick={() => setDetailWatch(watch)}>
                    {watch.nomi}
                  </h3>
                  <p className="cat-desc">{watch.izoh}</p>

                  <div className="cat-price-row">
                    <span className="cat-price-label">Rasmiy narx</span>
                    <span className="cat-price-val">{formatPrice(watch.narxi)}</span>
                  </div>

                  <div className="cat-actions">
                    <button
                      type="button"
                      className="btn-outline-gold"
                      style={{ justifyContent: 'center', padding: '10px 12px' }}
                      onClick={() => setDetailWatch(watch)}
                    >
                      Batafsil
                    </button>
                    <button
                      type="button"
                      className="btn-gold"
                      style={{ padding: '10px 14px' }}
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
      </section>

      {/* BATAFSIL KO'RISH MODALI */}
      {detailWatch && (
        <div
          className="detail-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailWatch(null);
          }}
        >
          <div className="detail-card">
            <button
              type="button"
              className="modal-close"
              onClick={() => setDetailWatch(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <div className="detail-img-side">
              <img
                src={detailWatch.rasmi}
                alt={detailWatch.nomi}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_WATCH_IMG;
                }}
              />
            </div>

            <div className="detail-info-side">
              <div>
                <span className="gold-badge">SOAT uzb • ORIGINAL</span>
                <h2 className="detail-title">{detailWatch.nomi}</h2>
                <div className="detail-price">{formatPrice(detailWatch.narxi)}</div>
                <p className="detail-desc">{detailWatch.izoh}</p>

                <div className="detail-perks">
                  <span>✓ 24 oylik rasmiy SOAT uzb servis kafolati</span>
                  <span>✓ Maxsus brend qutisi va pasporti bilan</span>
                  <span>✓ Toshkent bo‘ylab tezkor bepul yetkazish</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-gold"
                style={{ width: '100%' }}
                onClick={() => {
                  const chosen = detailWatch;
                  setDetailWatch(null);
                  onSelectWatch(chosen);
                }}
              >
                Buyurtma berish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}