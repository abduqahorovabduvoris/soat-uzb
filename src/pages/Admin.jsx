import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../App';

const FALLBACK_WATCH_IMG =
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80';

const SAMPLE_PRESET_IMAGES = [
  {
    label: 'Oltin Xronograf',
    url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Qora Avtomatik',
    url: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Klassik Charm',
    url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Admin({
  products = [],
  setProducts,
  defaultProducts = [],
  onLogout,
}) {
  const formRef = useRef(null);

  const [nomi, setNomi] = useState('');
  const [narxi, setNarxi] = useState('');
  const [rasmi, setRasmi] = useState('');
  const [izoh, setIzoh] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [adminSearch, setAdminSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const resetForm = () => {
    setNomi('');
    setNarxi('');
    setRasmi('');
    setIzoh('');
    setEditingId(null);
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      showToast("Rasm hajmi 2.5 MB dan kichik bo'lishi kerak!", 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRasmi(reader.result);
        showToast('Rasm muvaffaqiyatli yuklandi');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = nomi.trim();
    const numericPrice = Number(narxi);
    const cleanImage = rasmi.trim() || FALLBACK_WATCH_IMG;
    const cleanNote = izoh.trim();

    if (!cleanName || !numericPrice || numericPrice <= 0 || !cleanNote) {
      showToast("Barcha maydonlarni to'g'ri to'ldiring!", 'error');
      return;
    }

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                nomi: cleanName,
                narxi: numericPrice,
                rasmi: cleanImage,
                izoh: cleanNote,
              }
            : item
        )
      );
      showToast(`"${cleanName}" muvaffaqiyatli yangilandi!`);
      resetForm();
    } else {
      const newWatch = {
        id: Date.now(),
        nomi: cleanName,
        narxi: numericPrice,
        rasmi: cleanImage,
        izoh: cleanNote,
      };
      setProducts((prev) => [newWatch, ...prev]);
      showToast(`"${cleanName}" katalogga qo'shildi!`);
      resetForm();
    }
  };

  const startEdit = (watch) => {
    setEditingId(watch.id);
    setNomi(watch.nomi || '');
    setNarxi(String(watch.narxi || ''));
    setRasmi(watch.rasmi || '');
    setIzoh(watch.izoh || '');

    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const deletedName = deleteTarget.nomi;
    setProducts((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    if (editingId === deleteTarget.id) {
      resetForm();
    }
    setDeleteTarget(null);
    showToast(`"${deletedName}" ro'yxatdan o'chirildi`, 'warning');
  };

  const handleRestoreDefaults = () => {
    setProducts(defaultProducts);
    resetForm();
    setConfirmResetOpen(false);
    showToast("Boshlang'ich mahsulotlar bazasi tiklandi!");
  };

  const filteredProducts = products.filter((item) => {
    const q = adminSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.nomi || '').toLowerCase().includes(q) ||
      (item.izoh || '').toLowerCase().includes(q)
    );
  });

  const totalValue = products.reduce((sum, item) => sum + (Number(item.narxi) || 0), 0);
  const avgPrice = products.length > 0 ? Math.round(totalValue / products.length) : 0;

  return (
    <div className="admin-page">
      <style>{`
        @keyframes adminSlideDown {
          from {
            opacity: 0;
            transform: translateY(-18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes adminCardIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes toastPop {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .admin-page {
          padding: 40px 0 60px;
        }

        /* FLOATING TOAST */
        .admin-toast {
          position: fixed;
          top: 96px;
          right: 24px;
          z-index: 1300;
          padding: 14px 20px;
          border-radius: 14px;
          font-size: 0.9rem;
          font-weight: 600;
          backdrop-filter: blur(14px);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);
          animation: toastPop 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          max-width: 360px;
        }

        .admin-toast.success {
          background: rgba(16, 185, 129, 0.18);
          border: 1px solid rgba(16, 185, 129, 0.5);
          color: #6ee7b7;
        }

        .admin-toast.warning {
          background: rgba(245, 158, 11, 0.18);
          border: 1px solid rgba(245, 158, 11, 0.5);
          color: #fcd34d;
        }

        .admin-toast.error {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.55);
          color: #fca5a5;
        }

        /* TOP HEADER BAR */
        .admin-topbar {
          background: linear-gradient(155deg, #161c2b 0%, #0d1018 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 24px;
          padding: 28px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 28px;
          animation: adminSlideDown 0.5s ease;
        }

        .admin-topbar h1 {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 2.15rem);
          margin: 8px 0 4px;
          color: #f8fafc;
        }

        .admin-topbar p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .admin-top-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .btn-danger-outline {
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.35);
          padding: 10px 18px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn-danger-outline:hover {
          background: #ef4444;
          color: #fff;
        }

        /* KPI METRICS */
        .admin-kpis {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 32px;
        }

        .kpi-card {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 18px;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .kpi-card span {
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
        }

        .kpi-card strong {
          font-family: var(--font-display);
          font-size: 1.45rem;
          color: var(--gold);
        }

        /* EDITOR + LIVE PREVIEW WORKSPACE */
        .admin-workspace {
          display: grid;
          grid-template-columns: 1.35fr 0.65fr;
          gap: 26px;
          align-items: start;
          margin-bottom: 46px;
          scroll-margin-top: 96px;
        }

        .editor-card {
          background: linear-gradient(165deg, #161c2b 0%, #0f131d 100%);
          border: 1px solid rgba(212, 175, 55, 0.28);
          border-radius: 24px;
          padding: 30px;
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.5);
        }

        .editor-card.editing-mode {
          border-color: #38bdf8;
          box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.2), 0 22px 50px rgba(0, 0, 0, 0.55);
        }

        .editor-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
          flex-wrap: wrap;
        }

        .editor-head h2 {
          font-family: var(--font-display);
          font-size: 1.35rem;
          color: #f8fafc;
        }

        .editor-grid-2 {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 14px;
        }

        .upload-row {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-top: 8px;
          flex-wrap: wrap;
        }

        .file-upload-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 9px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px dashed rgba(212, 175, 55, 0.45);
          color: var(--gold);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .file-upload-label:hover {
          background: rgba(212, 175, 55, 0.22);
        }

        .preset-chip {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          padding: 6px 11px;
          border-radius: 8px;
          font-size: 0.76rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .preset-chip:hover {
          border-color: var(--gold);
          color: #f8fafc;
        }

        .editor-buttons {
          display: flex;
          gap: 12px;
          margin-top: 8px;
          flex-wrap: wrap;
        }

        /* LIVE PREVIEW CARD */
        .preview-panel {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.22);
          border-radius: 24px;
          padding: 22px;
        }

        .preview-label {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 14px;
          display: block;
        }

        .preview-watch-card {
          background: linear-gradient(180deg, #161c2b 0%, #0e121b 100%);
          border: 1px solid rgba(212, 175, 55, 0.24);
          border-radius: 18px;
          overflow: hidden;
        }

        .preview-watch-img {
          height: 205px;
          background: #080a0f;
          overflow: hidden;
        }

        .preview-watch-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .preview-watch-body {
          padding: 18px;
        }

        .preview-watch-body h4 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          margin-bottom: 6px;
          color: #f8fafc;
        }

        .preview-watch-body p {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 14px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* INVENTORY LIST SECTION */
        .inventory-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .inventory-header h2 {
          font-family: var(--font-display);
          font-size: 1.5rem;
        }

        .admin-search-input {
          width: 100%;
          max-width: 340px;
          padding: 11px 16px;
          border-radius: 11px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          background: rgba(16, 20, 30, 0.9);
          color: var(--text-primary);
          font-size: 0.9rem;
          outline: none;
        }

        .admin-search-input:focus {
          border-color: var(--gold);
        }

        .inventory-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .inv-card {
          background: linear-gradient(180deg, #161c2b 0%, #0e121b 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, border-color 0.3s ease;
          animation: adminCardIn 0.45s ease both;
        }

        .inv-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.45);
        }

        .inv-card.active-edit {
          border-color: #38bdf8;
        }

        .inv-img {
          position: relative;
          height: 200px;
          background: #080a0f;
        }

        .inv-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .inv-id-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(8, 10, 15, 0.82);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #cbd5e1;
          font-size: 0.72rem;
          padding: 3px 9px;
          border-radius: 8px;
        }

        .inv-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .inv-body h3 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          margin-bottom: 6px;
          color: #f8fafc;
        }

        .inv-price {
          font-weight: 700;
          color: var(--gold);
          font-size: 1rem;
          margin-bottom: 8px;
        }

        .inv-note {
          color: var(--text-secondary);
          font-size: 0.83rem;
          line-height: 1.55;
          margin-bottom: 18px;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .inv-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn-edit {
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.35);
          color: #7dd3fc;
          padding: 9px 12px;
          border-radius: 9px;
          font-weight: 600;
          font-size: 0.83rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-edit:hover {
          background: #0284c7;
          color: #fff;
        }

        .btn-delete {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          padding: 9px 12px;
          border-radius: 9px;
          font-weight: 600;
          font-size: 0.83rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-delete:hover {
          background: #dc2626;
          color: #fff;
        }

        @media (max-width: 1024px) {
          .admin-workspace {
            grid-template-columns: 1fr;
          }
          .inventory-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .admin-kpis,
          .editor-grid-2,
          .inventory-grid {
            grid-template-columns: 1fr;
          }
          .admin-topbar,
          .editor-card {
            padding: 22px 18px;
          }
        }
      `}</style>

      {/* NOTIFICATION TOAST */}
      {toast && <div className={`admin-toast ${toast.type}`}>{toast.message}</div>}

      <div className="container">
        {/* TOPBAR */}
        <div className="admin-topbar">
          <div>
            <span className="gold-badge">SOAT uzb • ADMIN PANEL</span>
            <h1>Mahsulotlarni Boshqarish Markazi</h1>
            <p>
              Barcha qo‘shilgan, tahrirlangan yoki o‘chirilgan soatlar avtomatik ravishda brauzer xotirasida (localhost) saqlanadi.
            </p>
          </div>

          <div className="admin-top-actions">
            <Link to="/catalog" className="btn-outline-gold">
              Katalogni ko‘rish
            </Link>
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => setConfirmResetOpen(true)}
            >
              Bazani tiklash
            </button>
            <button type="button" className="btn-danger-outline" onClick={onLogout}>
              Chiqish
            </button>
          </div>
        </div>

        {/* KPI METRICS */}
        <div className="admin-kpis">
          <div className="kpi-card">
            <span>Jami soatlar soni</span>
            <strong>{products.length} ta model</strong>
          </div>
          <div className="kpi-card">
            <span>O‘rtacha narx</span>
            <strong>{formatPrice(avgPrice)}</strong>
          </div>
          <div className="kpi-card">
            <span>Saqlash holati</span>
            <strong style={{ color: '#10b981', fontSize: '1.2rem' }}>
              ● LocalStorage Faol
            </strong>
          </div>
        </div>

        {/* ADD / EDIT FORM + LIVE PREVIEW */}
        <div ref={formRef} className="admin-workspace">
          <div className={`editor-card ${editingId !== null ? 'editing-mode' : ''}`}>
            <div className="editor-head">
              <div>
                <span className="gold-badge">
                  {editingId !== null ? 'TAHRIRLASH REJIMI' : 'YANGI MAHSULOT'}
                </span>
                <h2 style={{ marginTop: '8px' }}>
                  {editingId !== null
                    ? 'Soat ma’lumotlarini tahrirlash'
                    : 'Katalogga yangi soat qo‘shish'}
                </h2>
              </div>

              {editingId !== null && (
                <button type="button" className="btn-outline-gold" onClick={resetForm}>
                  Bekor qilish
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="editor-grid-2">
                <div className="form-group">
                  <label className="form-label">Mahsulot nomi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: SOAT uzb Chrono Silver"
                    value={nomi}
                    onChange={(e) => setNomi(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Narxi (so‘mda) *</label>
                  <input
                    type="number"
                    min="1000"
                    step="1000"
                    className="form-input"
                    placeholder="Masalan: 5500000"
                    value={narxi}
                    onChange={(e) => setNarxi(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mahsulot rasmi (URL manzil yoki fayl yuklash)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="https://... rasm havolasini kiriting yoki pastdan fayl tanlang"
                  value={rasmi}
                  onChange={(e) => setRasmi(e.target.value)}
                />

                <div className="upload-row">
                  <label className="file-upload-label">
                    📁 Kompyuterdan rasm tanlash
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      style={{ display: 'none' }}
                    />
                  </label>

                  {SAMPLE_PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="preset-chip"
                      onClick={() => setRasmi(preset.url)}
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mahsulot izohi (tavsifi) *</label>
                <textarea
                  rows="3"
                  className="form-input"
                  placeholder="Mexanizm turi, oyna materiali, suvga chidamliligi va kafolat haqida yozing..."
                  value={izoh}
                  onChange={(e) => setIzoh(e.target.value)}
                  required
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="editor-buttons">
                <button type="submit" className="btn-gold">
                  {editingId !== null ? "O'zgarishlarni saqlash" : "Soatni katalogga qo'shish"}
                </button>
                {(nomi || narxi || rasmi || izoh) && (
                  <button type="button" className="btn-outline-gold" onClick={resetForm}>
                    Maydonlarni tozalash
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* LIVE PREVIEW */}
          <div className="preview-panel">
            <span className="preview-label">Jonli ko‘rinish (Preview)</span>
            <div className="preview-watch-card">
              <div className="preview-watch-img">
                <img
                  src={rasmi.trim() || FALLBACK_WATCH_IMG}
                  alt="Oldindan ko'rish"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_WATCH_IMG;
                  }}
                />
              </div>
              <div className="preview-watch-body">
                <h4>{nomi.trim() || 'SOAT uzb Yangi Model'}</h4>
                <p>
                  {izoh.trim() ||
                    "Bu yerda mahsulotning qisqacha izohi va texnik xususiyatlari ko'rinadi."}
                </p>
                <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '1.05rem' }}>
                  {formatPrice(narxi || 0)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EXISTING PRODUCTS LIST */}
        <div className="inventory-header">
          <h2>Barcha Mahsulotlar ({filteredProducts.length})</h2>
          <input
            type="text"
            className="admin-search-input"
            placeholder="Ro'yxatdan qidirish..."
            value={adminSearch}
            onChange={(e) => setAdminSearch(e.target.value)}
          />
        </div>

        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '54px 20px',
              background: 'var(--bg-card)',
              borderRadius: '20px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <h3>Mahsulotlar topilmadi</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
              Yuqoridagi forma orqali yangi soat qo‘shishingiz mumkin.
            </p>
          </div>
        ) : (
          <div className="inventory-grid">
            {filteredProducts.map((watch) => (
              <article
                key={watch.id}
                className={`inv-card ${editingId === watch.id ? 'active-edit' : ''}`}
              >
                <div className="inv-img">
                  <span className="inv-id-badge">ID: {watch.id}</span>
                  <img
                    src={watch.rasmi}
                    alt={watch.nomi}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_WATCH_IMG;
                    }}
                  />
                </div>

                <div className="inv-body">
                  <h3>{watch.nomi}</h3>
                  <div className="inv-price">{formatPrice(watch.narxi)}</div>
                  <p className="inv-note">{watch.izoh}</p>

                  <div className="inv-actions">
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => startEdit(watch)}
                    >
                      Tahrirlash
                    </button>
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => setDeleteTarget(watch)}
                    >
                      O‘chirish
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div className="modal-box" style={{ maxWidth: '410px', textAlign: 'center' }}>
            <span className="gold-badge" style={{ color: '#fca5a5', borderColor: 'rgba(239,68,68,0.4)' }}>
              O‘CHIRISHNI TASDIQLANG
            </span>
            <h3 className="modal-title" style={{ fontSize: '1.3rem' }}>
              Ushbu soatni o‘chirasizmi?
            </h3>
            <p className="modal-subtitle">
              <strong>“{deleteTarget.nomi}”</strong> katalogdan butunlay o‘chiriladi.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <button
                type="button"
                className="btn-outline-gold"
                style={{ justifyContent: 'center' }}
                onClick={() => setDeleteTarget(null)}
              >
                Bekor qilish
              </button>
              <button
                type="button"
                className="btn-danger-outline"
                style={{ background: '#dc2626', color: '#fff' }}
                onClick={confirmDelete}
              >
                Ha, o‘chirish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET DEFAULTS MODAL */}
      {confirmResetOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmResetOpen(false);
          }}
        >
          <div className="modal-box" style={{ maxWidth: '420px', textAlign: 'center' }}>
            <span className="gold-badge">BAZANI TIKLASH</span>
            <h3 className="modal-title" style={{ fontSize: '1.3rem' }}>
              Boshlang‘ich holatga qaytarilsinmi?
            </h3>
            <p className="modal-subtitle">
              Barcha qo‘shilgan o‘zgarishlar o‘rniga SOAT uzb ning standart 6 ta soat kolleksiyasi tiklanadi.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <button
                type="button"
                className="btn-outline-gold"
                style={{ justifyContent: 'center' }}
                onClick={() => setConfirmResetOpen(false)}
              >
                Bekor qilish
              </button>
              <button type="button" className="btn-gold" onClick={handleRestoreDefaults}>
                Tiklash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}