import React, { useState } from 'react';

const BRANCHES = [
  {
    id: 'navoiy',
    city: 'Toshkent • Flagman',
    name: 'SOAT uzb — Navoiy Ko‘chasi Butiki',
    address: 'Toshkent sh., Shayxontohur tumani, Alisher Navoiy ko‘chasi, 24-uy',
    hours: 'Har kuni: 10:00 — 21:00 (dam olish kunlarisiz)',
    phone: '+998 (71) 200-88-99',
    landmark: 'Mo‘ljal: Milliy akademik drama teatri ro‘parasi',
    services: ['To‘liq kolleksiya', 'Servis laboratoriyasi', 'VIP sovg‘a qadoqlash'],
  },
  {
    id: 'tashkent-city',
    city: 'Toshkent • Showroom',
    name: 'SOAT uzb — Tashkent City Mall',
    address: 'Toshkent sh., Botir Zokirov ko‘chasi, 7-uy, 2-qavat, B-14 butik',
    hours: 'Har kuni: 10:00 — 22:00',
    phone: '+998 (90) 911-88-99',
    landmark: 'Mo‘ljal: Tashkent City Mall markaziy atriyum yonida',
    services: ['Eksklyuziv kolleksiya', 'Shaxsiy stilist maslahati', 'Kamar almashtirish'],
  },
  {
    id: 'samarkand',
    city: 'Samarqand • Filial',
    name: 'SOAT uzb — Registon Plaza',
    address: 'Samarqand sh., Universitet xiyoboni, 18-uy',
    hours: 'Dushanba — Yakshanba: 10:00 — 20:00',
    phone: '+998 (66) 233-88-99',
    landmark: 'Mo‘ljal: Universitet xiyoboni markaziy kirish qismi',
    services: ['Klassik va avtomatik modellar', 'Rasmiy kafolat markazi', 'Tezkor yetkazish'],
  },
];

const INQUIRY_TOPICS = [
  'Soat tanlash bo‘yicha maslahat',
  'VIP sovg‘a va gravirovka',
  'Korporativ buyurtma',
  'Yetkazib berish va to‘lov',
];

const FAQ_ITEMS = [
  {
    q: 'Toshkent va viloyatlarga yetkazib berish qancha vaqt oladi?',
    a: 'Toshkent shahri ichida buyurtmalar maxsus kuryer orqali 2 soat ichida bepul yetkazib beriladi. Barcha viloyat markazlariga esa 1–2 ish kuni ichida sug‘urtalangan pochta orqali yetkazamiz.',
  },
  {
    q: 'Soatlarni qabul qilishdan oldin ko‘rib, taqib tekshirish mumkinmi?',
    a: 'Albatta. Kuryerimiz sizga bir nechta tanlangan modellarni olib borishi mumkin — joyida ko‘rib, bilagingizga moslab, so‘ng to‘lovni amalga oshirasiz.',
  },
  {
    q: 'Qanday to‘lov usullari mavjud?',
    a: 'Naqd pul, Uzcard, Humo, Visa/Mastercard kartalari hamda Click va Payme ilovalari orqali to‘lov qilish imkoniyati mavjud.',
  },
  {
    q: 'Rasmiy kafolat nimalarni o‘z ichiga oladi?',
    a: 'Barcha soatlarga 24 oylik rasmiy SOAT uzb kafolati beriladi. Kafolat mexanizmning zavod nuqsonlari va aniqlik sozlamalarini to‘liq qoplaydi.',
  },
];

export default function Contact() {
  const [activeBranchId, setActiveBranchId] = useState(BRANCHES[0].id);
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const currentBranch =
    BRANCHES.find((b) => b.id === activeBranchId) || BRANCHES[0];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSentSuccess(true);
  };

  return (
    <div className="contact-page">
      <style>{`
        @keyframes contactFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes livePulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.45;
            transform: scale(1.3);
          }
        }

        @keyframes branchSwitch {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .contact-page {
          padding-bottom: 36px;
        }

        /* HERO */
        .contact-hero {
          padding: 72px 0 56px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.14);
          background: radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.1), transparent 62%);
          text-align: center;
        }

        .contact-hero-inner {
          max-width: 740px;
          margin: 0 auto;
          animation: contactFadeUp 0.6s ease;
        }

        .contact-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3.1rem);
          line-height: 1.15;
          margin: 14px 0 14px;
          color: #f8fafc;
        }

        .contact-title span {
          background: linear-gradient(135deg, #fff5cf 0%, #d4af37 55%, #9b7414 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .contact-lead {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.75;
        }

        /* QUICK CONTACT CARDS */
        .quick-channels {
          padding: 46px 0 54px;
        }

        .channels-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .channel-card {
          background: linear-gradient(165deg, #161c2b 0%, #0f131d 100%);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          padding: 26px 24px;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .channel-card:hover {
          transform: translateY(-6px);
          border-color: rgba(212, 175, 55, 0.55);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.55);
        }

        .channel-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.28);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .channel-card h3 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .channel-main-val {
          display: block;
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 700;
          color: #f8fafc;
          text-decoration: none;
          margin-bottom: 6px;
          transition: color 0.2s ease;
        }

        .channel-main-val:hover {
          color: var(--gold);
        }

        .channel-note {
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        /* MAIN SPLIT: BRANCHES + FORM */
        .contact-main-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 30px;
          align-items: start;
          margin-bottom: 72px;
        }

        .branches-panel {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.24);
          border-radius: 26px;
          padding: 32px;
        }

        .branch-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 18px 0 24px;
        }

        .branch-tab-btn {
          padding: 9px 16px;
          border-radius: 99px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(8, 10, 15, 0.65);
          color: var(--text-secondary);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .branch-tab-btn:hover {
          border-color: rgba(212, 175, 55, 0.45);
          color: #f8fafc;
        }

        .branch-tab-btn.active {
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #080a0f;
          border-color: transparent;
          box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
        }

        .branch-detail-card {
          background: rgba(8, 10, 15, 0.72);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          padding: 26px;
          animation: branchSwitch 0.35s ease;
        }

        .status-live {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #6ee7b7;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 4px 12px;
          border-radius: 99px;
          margin-bottom: 14px;
        }

        .status-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          animation: livePulse 2s infinite;
        }

        .branch-detail-card h3 {
          font-family: var(--font-display);
          font-size: 1.3rem;
          color: #f8fafc;
          margin-bottom: 16px;
        }

        .branch-info-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .branch-info-row {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .branch-info-row span {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: var(--gold);
          font-weight: 700;
        }

        .branch-info-row strong {
          font-size: 0.93rem;
          font-weight: 500;
          color: #e2e8f0;
        }

        .branch-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .branch-tag {
          font-size: 0.78rem;
          padding: 5px 12px;
          border-radius: 8px;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.22);
          color: #f8fafc;
        }

        /* STYLIZED ARCHITECTURAL MAP PREVIEW */
        .map-visual-card {
          margin-top: 20px;
          height: 155px;
          border-radius: 16px;
          border: 1px solid rgba(212, 175, 55, 0.22);
          background:
            linear-gradient(rgba(212, 175, 55, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.07) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.16), rgba(8, 10, 15, 0.95) 70%);
          background-size: 26px 26px, 26px 26px, 100% 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 16px;
          position: relative;
          overflow: hidden;
        }

        .map-pin-badge {
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #080a0f;
          font-weight: 800;
          font-size: 0.78rem;
          padding: 6px 14px;
          border-radius: 99px;
          box-shadow: 0 10px 25px rgba(212, 175, 55, 0.4);
          margin-bottom: 8px;
        }

        /* CONTACT FORM CARD */
        .contact-form-panel {
          background: linear-gradient(160deg, #161c2b 0%, #0d1018 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 26px;
          padding: 34px;
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.6);
        }

        .contact-form-panel h2 {
          font-family: var(--font-display);
          font-size: 1.55rem;
          margin: 12px 0 8px;
        }

        .contact-form-panel p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 22px;
        }

        .topic-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }

        .topic-pill {
          padding: 7px 13px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(8, 10, 15, 0.65);
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .topic-pill:hover {
          border-color: rgba(212, 175, 55, 0.45);
          color: #f8fafc;
        }

        .topic-pill.active {
          background: rgba(212, 175, 55, 0.16);
          border-color: var(--gold);
          color: var(--gold);
        }

        /* FAQ SECTION */
        .faq-section {
          max-width: 880px;
          margin: 0 auto;
        }

        .faq-head {
          text-align: center;
          margin-bottom: 30px;
        }

        .faq-head h2 {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          margin-top: 10px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .faq-item {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 18px;
          overflow: hidden;
          transition: border-color 0.25s ease;
        }

        .faq-item.open {
          border-color: rgba(212, 175, 55, 0.48);
        }

        .faq-question {
          width: 100%;
          background: none;
          border: none;
          padding: 20px 24px;
          text-align: left;
          color: #f8fafc;
          font-size: 1rem;
          font-weight: 600;
          font-family: inherit;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          cursor: pointer;
        }

        .faq-toggle-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-weight: 700;
        }

        .faq-answer {
          padding: 0 24px 20px;
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.7;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 14px;
        }

        @media (max-width: 980px) {
          .channels-grid {
            grid-template-columns: 1fr;
          }
          .contact-main-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .branches-panel,
          .contact-form-panel {
            padding: 22px 18px;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <span className="gold-badge">SOAT uzb • ALOQA VA MANZILLAR</span>
          <h1 className="contact-title">
            Biz Bilan <span>Bog‘laning</span>
          </h1>
          <p className="contact-lead">
            Soat tanlash, VIP sovg‘a tayyorlash yoki servis bo‘yicha savollaringiz bormi? Shaxsiy maslahatchilarimiz har kuni sizga yordam berishga tayyor.
          </p>
        </div>
      </section>

      {/* QUICK CHANNELS */}
      <section className="container quick-channels">
        <div className="channels-grid">
          <div className="channel-card">
            <div className="channel-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3>Call-Markaz</h3>
            <a href="tel:+998712008899" className="channel-main-val">
              +998 (71) 200-88-99
            </a>
            <span className="channel-note">Har kuni 09:00 dan 22:00 gacha qo‘ng‘iroqlarni qabul qilamiz</span>
          </div>

          <div className="channel-card">
            <div className="channel-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
            <h3>Tezkor Messenjer</h3>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="channel-main-val"
            >
              @soatuzb_concierge
            </a>
            <span className="channel-note">Jonli foto va video obzorlarni 5 daqiqada yuboramiz</span>
          </div>

          <div className="channel-card">
            <div className="channel-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Korporativ Hamkorlik</h3>
            <a href="mailto:info@soatuzb.uz" className="channel-main-val">
              info@soatuzb.uz
            </a>
            <span className="channel-note">Kompaniyalar uchun maxsus logotipli sovg‘a to‘plamlari</span>
          </div>
        </div>
      </section>

      {/* BRANCHES + CONTACT FORM */}
      <section className="container">
        <div className="contact-main-grid">
          {/* FILIALLAR PANELI */}
          <div className="branches-panel">
            <span className="gold-badge">SHOWROOM & BUTIKLAR</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', marginTop: '10px' }}>
              Filiallarimizga Tashrif Buyuring
            </h2>

            <div className="branch-tabs">
              {BRANCHES.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  className={`branch-tab-btn ${activeBranchId === branch.id ? 'active' : ''}`}
                  onClick={() => setActiveBranchId(branch.id)}
                >
                  {branch.city}
                </button>
              ))}
            </div>

            <div key={currentBranch.id} className="branch-detail-card">
              <div className="status-live">
                <span className="status-live-dot" />
                Hozir ochiq • Tashrif uchun kutamiz
              </div>

              <h3>{currentBranch.name}</h3>

              <div className="branch-info-list">
                <div className="branch-info-row">
                  <span>Manzil</span>
                  <strong>{currentBranch.address}</strong>
                </div>
                <div className="branch-info-row">
                  <span>Mo‘ljal</span>
                  <strong>{currentBranch.landmark}</strong>
                </div>
                <div className="branch-info-row">
                  <span>Ish vaqti</span>
                  <strong>{currentBranch.hours}</strong>
                </div>
                <div className="branch-info-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <span>Filial telefoni</span>
                  <strong>{currentBranch.phone}</strong>
                </div>
              </div>

              <div className="branch-tags">
                {currentBranch.services.map((srv) => (
                  <span key={srv} className="branch-tag">
                    ✦ {srv}
                  </span>
                ))}
              </div>

              <div className="map-visual-card">
                <span className="map-pin-badge">📍 {currentBranch.city}</span>
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1', maxWidth: '380px' }}>
                  {currentBranch.address}
                </div>
              </div>
            </div>
          </div>

          {/* MUROJAAT FORMASI */}
          <div className="contact-form-panel">
            <span className="gold-badge">SHAXSIY MASLAHAT</span>
            <h2>Savolingizni Qoldiring</h2>
            <p>
              Murojaat mavzusini tanlang va aloqa ma’lumotlaringizni yozing — mutaxassisimiz 10 daqiqa ichida bog‘lanadi.
            </p>

            {sentSuccess ? (
              <div className="success-alert" style={{ padding: '28px 20px' }}>
                <div style={{ fontSize: '1.1rem', marginBottom: '8px' }}>
                  Xabaringiz muvaffaqiyatli yuborildi!
                </div>
                <p style={{ fontWeight: 400, fontSize: '0.9rem', color: '#d1fae5', marginBottom: '18px' }}>
                  Rahmat, <strong>{fullName}</strong>! “{selectedTopic}” bo‘yicha shaxsiy maslahatchimiz tez orada sizga qo‘ng‘iroq qiladi.
                </p>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    setSentSuccess(false);
                    setFullName('');
                    setPhone('');
                    setMessage('');
                  }}
                >
                  Yangi xabar yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Murojaat mavzusi</label>
                  <div className="topic-pills">
                    {INQUIRY_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        className={`topic-pill ${selectedTopic === topic ? 'active' : ''}`}
                        onClick={() => setSelectedTopic(topic)}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Ismingiz *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ismingizni kiriting"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqamingiz *</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Xabar matni (ixtiyoriy)</label>
                  <textarea
                    rows="3"
                    className="form-input"
                    placeholder="Qaysi model yoki xizmat sizni qiziqtirmoqda?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                  Xabarni yuborish
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ ACCORDION */}
        <div className="faq-section">
          <div className="faq-head">
            <span className="gold-badge">KO‘P BERILADIGAN SAVOLLAR</span>
            <h2>Mijozlarimiz Uchun Muhim Ma’lumotlar</h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIdx === index;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}