import React, { useState, useRef } from 'react';
import { formatPrice } from '../App';

const SERVICE_ITEMS = [
  {
    id: 'diagnostics',
    code: '01',
    title: 'To‘liq Mexanizm Diagnostikasi va Profilaktika',
    price: 350000,
    duration: '1 — 2 kun',
    warranty: '12 oy kafolat',
    summary:
      'Avtomatik va mexanik kalibrlarni qismlarga ajratish, ultrasonik vannada tozalash, Shveytsariya Moebius moylari bilan moylash va Witschi uskunasida aniqlikni sozlash.',
    includes: [
      'Amplituda va kunlik og‘ishni o‘lchash',
      'Ultrasonik chuqur tozalash',
      'Original Shveytsariya moylari bilan ishlov',
    ],
  },
  {
    id: 'sapphire-glass',
    code: '02',
    title: 'Sapfir va Mineral Oyna Almashtirish',
    price: 480000,
    duration: '3 — 5 soat',
    warranty: '24 oy kafolat',
    summary:
      'Tirnalgan yoki singan oynani anti-reflektiv qoplamali asl sapfir kristallga almashtirish va korpus germetikligini qayta tiklash.',
    includes: [
      'Mikron aniqlikda o‘lcham moslash',
      'Anti-reflektiv himoya qatlami',
      'Bosim ostida germetiklik testi',
    ],
  },
  {
    id: 'polishing',
    code: '03',
    title: 'Korpus va Bilaguzuk Lazer Polirovkasi',
    price: 420000,
    duration: '1 kun',
    warranty: 'Zavod ko‘rinishi',
    summary:
      '316L zanglamaydigan po‘lat va zarhal korpuslardagi mayda tirnalishlarni ketkazish, satin va jiloli yuzalarni zavod holatiga qaytarish.',
    includes: [
      'Satin va oyna jilosini alohida tiklash',
      'Bilaguzuk bo‘g‘inlarini mustahkamlash',
      'Maxsus himoya qoplamasi',
    ],
  },
  {
    id: 'battery-seal',
    code: '04',
    title: 'Original Batareya va Qistirmalar Yangilash',
    price: 180000,
    duration: '30 daqiqa',
    warranty: '18 oy kafolat',
    summary:
      'Shveytsariyaning Renata va Yaponiyaning Sony original batareyalarini o‘rnatish hamda rezina qistirmalarni silikon bilan himoyalash.',
    includes: [
      'Renata Swiss original elementi',
      'Kontaktlarni oksidlanishdan tozalash',
      '10 ATM gacha suv o‘tkazmaslik nazorati',
    ],
  },
  {
    id: 'strap-craft',
    code: '05',
    title: 'Italiya Charm Kamar Tikish va Moslash',
    price: 390000,
    duration: '2 — 3 kun',
    warranty: '12 oy kafolat',
    summary:
      'Qo‘lda ishlangan tabiiy buzoq va timsoh terisidan kamarlar tayyorlash, bilak o‘lchamiga moslash va original qisqich o‘rnatish.',
    includes: [
      '18mm — 24mm barcha o‘lchamlar',
      'Gipoallergen ichki qoplama',
      'Bepul o‘rnatish va sozlash',
    ],
  },
  {
    id: 'waterproof-test',
    code: '06',
    title: 'Vakuum va Bosim Germetiklik Tekshiruvi',
    price: 150000,
    duration: '25 daqiqa',
    warranty: 'Rasmiy chek-varaq',
    summary:
      'Suzish yoki sayohatdan oldin soatingizning suv bosimiga chidamliligini maxsus quruq va ho‘l sinov kamerasida tekshirish.',
    includes: [
      '20 ATM (200m) gacha bosim sinovi',
      'Toj va orqa qopqoq qistirma nazorati',
      'Tezkor diagnostika xulosasi',
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Bepul Dastlabki Ko‘rik',
    desc: 'Ustamiz mikroskop va xronograf yordamida soat holatini 15 daqiqada tekshirib beradi.',
  },
  {
    step: '02',
    title: 'Aniq Narx va Muddat',
    desc: 'Ish boshlanishidan oldin barcha ehtiyot qismlar va xizmat narxi siz bilan kelishiladi.',
  },
  {
    step: '03',
    title: 'Laboratoriya Jarayoni',
    desc: 'Changdan himoyalangan maxsus stolda asl uskunalar bilan ehtiyotkorlik bilan bajariladi.',
  },
  {
    step: '04',
    title: '24 Soatlik Nazorat',
    desc: 'Tayyor soat 24 soat davomida aniqlik va germetiklik testidan o‘tib, kafolat bilan topshiriladi.',
  },
];

export default function Services() {
  const bookingSectionRef = useRef(null);

  const [selectedService, setSelectedService] = useState(SERVICE_ITEMS[0].title);
  const [watchModel, setWatchModel] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const handleChooseService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setBookingSubmitted(false);
    if (bookingSectionRef.current) {
      bookingSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;
    setBookingSubmitted(true);
  };

  return (
    <div className="services-page">
      <style>{`
        @keyframes serviceReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseRing {
          0% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.45);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(212, 175, 55, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0);
          }
        }

        .services-page {
          padding-bottom: 36px;
        }

        /* HERO */
        .services-hero {
          padding: 72px 0 58px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.14);
          background: radial-gradient(circle at 80% 15%, rgba(212, 175, 55, 0.1), transparent 55%);
          text-align: center;
        }

        .services-hero-inner {
          max-width: 760px;
          margin: 0 auto;
          animation: serviceReveal 0.6s ease;
        }

        .services-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3.1rem);
          line-height: 1.15;
          margin: 14px 0 14px;
          color: #f8fafc;
        }

        .services-title span {
          background: linear-gradient(135deg, #fff5cf 0%, #d4af37 55%, #9b7414 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .services-lead {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.75;
          margin-bottom: 28px;
        }

        /* SERVICES GRID */
        .services-list-section {
          padding: 58px 0 68px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .service-card {
          position: relative;
          background: linear-gradient(170deg, #161c2b 0%, #0e121b 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 22px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease,
                      box-shadow 0.35s ease;
          animation: serviceReveal 0.55s ease both;
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.55);
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.65), 0 0 24px rgba(212, 175, 55, 0.12);
        }

        .service-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .service-code {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--gold);
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-meta-pill {
          font-size: 0.75rem;
          font-weight: 600;
          color: #cbd5e1;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 5px 12px;
          border-radius: 99px;
        }

        .service-card h3 {
          font-family: var(--font-display);
          font-size: 1.14rem;
          line-height: 1.35;
          color: #f8fafc;
          margin-bottom: 10px;
        }

        .service-summary {
          color: var(--text-secondary);
          font-size: 0.88rem;
          line-height: 1.65;
          margin-bottom: 18px;
        }

        .service-checklist {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 22px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .service-checklist li {
          font-size: 0.83rem;
          color: #cbd5e1;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .service-checklist li::before {
          content: '✦';
          color: var(--gold);
          font-size: 0.75rem;
        }

        .service-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(212, 175, 55, 0.16);
        }

        .service-price-box span {
          display: block;
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .service-price-box strong {
          font-size: 1.05rem;
          color: var(--gold);
        }

        /* 4-STEP DIAGNOSTIC WORKFLOW */
        .workflow-section {
          padding: 24px 0 74px;
        }

        .workflow-box {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.24);
          border-radius: 26px;
          padding: 42px 34px;
        }

        .workflow-head {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 38px;
        }

        .workflow-head h2 {
          font-family: var(--font-display);
          font-size: clamp(1.65rem, 3vw, 2.25rem);
          margin-top: 12px;
        }

        .workflow-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .step-card {
          background: rgba(8, 10, 15, 0.65);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 18px;
          padding: 24px 20px;
          position: relative;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .step-card:hover {
          transform: translateY(-5px);
          border-color: var(--gold);
        }

        .step-badge {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #080a0f;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.92rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          animation: pulseRing 3.5s infinite;
        }

        .step-card h3 {
          font-size: 1rem;
          margin-bottom: 8px;
          color: #f8fafc;
        }

        .step-card p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* APPOINTMENT BOOKING SECTION */
        .booking-section {
          scroll-margin-top: 100px;
        }

        .booking-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 34px;
          background: linear-gradient(155deg, #161c2b 0%, #0d1018 100%);
          border: 1px solid rgba(212, 175, 55, 0.32);
          border-radius: 26px;
          padding: 40px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6);
        }

        .booking-info h2 {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 2.8vw, 2.2rem);
          margin: 14px 0 14px;
        }

        .booking-info p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
          margin-bottom: 24px;
        }

        .lab-highlights {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .lab-item {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 14px;
          padding: 14px 16px;
        }

        .lab-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--gold);
          margin-top: 6px;
          flex-shrink: 0;
        }

        .booking-form-card {
          background: rgba(8, 10, 15, 0.68);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 28px;
        }

        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .workflow-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .booking-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .services-grid,
          .workflow-grid,
          .form-row-2 {
            grid-template-columns: 1fr;
          }
          .booking-grid,
          .workflow-box {
            padding: 24px 18px;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="services-hero">
        <div className="container services-hero-inner">
          <span className="gold-badge">SOAT uzb • SERVIS MARKAZI</span>
          <h1 className="services-title">
            Professional Soatsozlik Va <span>Servis Xizmatlari</span>
          </h1>
          <p className="services-lead">
            Mexanik va kvarts soatlaringizni tajribali horolog ustalarimizga ishoning. Shveytsariya uskunalari, original ehtiyot qismlar va har bir bajarilgan ishga rasmiy kafolat.
          </p>
          <button
            type="button"
            className="btn-gold"
            onClick={() => handleChooseService(SERVICE_ITEMS[0].title)}
          >
            Ustaga onlayn yozilish
          </button>
        </div>
      </section>

      {/* SERVICES CATALOG */}
      <section className="container services-list-section">
        <div className="services-grid">
          {SERVICE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="service-card"
              style={{ animationDelay: `${idx * 0.07}s` }}
            >
              <div>
                <div className="service-card-top">
                  <span className="service-code">{item.code}</span>
                  <span className="service-meta-pill">
                    {item.duration} • {item.warranty}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p className="service-summary">{item.summary}</p>

                <ul className="service-checklist">
                  {item.includes.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="service-bottom">
                <div className="service-price-box">
                  <span>Boshlang‘ich narx</span>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
                <button
                  type="button"
                  className="btn-outline-gold"
                  style={{ padding: '9px 15px', fontSize: '0.83rem' }}
                  onClick={() => handleChooseService(item.title)}
                >
                  Yozilish →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WORKFLOW STEPS */}
      <section className="container workflow-section">
        <div className="workflow-box">
          <div className="workflow-head">
            <span className="gold-badge">ISH TARTIBI</span>
            <h2>Servis Jarayoni Qanday O‘tadi?</h2>
          </div>

          <div className="workflow-grid">
            {WORKFLOW_STEPS.map((st) => (
              <div key={st.step} className="step-card">
                <div className="step-badge">{st.step}</div>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING */}
      <section ref={bookingSectionRef} className="container booking-section">
        <div className="booking-grid">
          <div className="booking-info">
            <span className="gold-badge">ONLINE QABUL</span>
            <h2>Ustaxonaga Navbatga Yoziling</h2>
            <p>
              Soatingiz modeli va kerakli xizmat turini belgilang. Katta soatsoz ustamiz siz bilan bog‘lanib, qulay vaqtni tasdiqlaydi.
            </p>

            <div className="lab-highlights">
              <div className="lab-item">
                <span className="lab-dot" />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                    Bepul dastlabki diagnostika
                  </strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    Nosozlik sababini aniqlash va maslahat berish mutlaqo bepul.
                  </span>
                </div>
              </div>

              <div className="lab-item">
                <span className="lab-dot" />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                    Kuryer orqali olib ketish xizmati
                  </strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    Toshkent shahri bo‘ylab soatingizni sug‘urtalangan holda ustaxonaga olib kelamiz.
                  </span>
                </div>
              </div>

              <div className="lab-item">
                <span className="lab-dot" />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                    Servis manzili va ish vaqti
                  </strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    Navoiy ko‘chasi 24, SOAT uzb Butiki • Har kuni 10:00 — 20:00.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="booking-form-card">
            {bookingSubmitted ? (
              <div className="success-alert" style={{ padding: '28px 20px' }}>
                <div style={{ fontSize: '1.1rem', marginBottom: '8px' }}>
                  So‘rovingiz muvaffaqiyatli qabul qilindi!
                </div>
                <p style={{ fontWeight: 400, fontSize: '0.9rem', color: '#d1fae5', marginBottom: '18px' }}>
                  Tanlangan xizmat: <strong>{selectedService}</strong>. Ustaxonamiz administratori 15 daqiqa ichida sizga qo‘ng‘iroq qiladi.
                </p>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    setBookingSubmitted(false);
                    setWatchModel('');
                    setNotes('');
                  }}
                >
                  Yana so‘rov yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <label className="form-label">Xizmat turini tanlang</label>
                  <select
                    className="form-input"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                  >
                    {SERVICE_ITEMS.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({formatPrice(s.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Ismingiz *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Masalan: Jasur"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Telefon raqamingiz *</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+998 90 123 45 67"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Soat brendi / modeli</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Masalan: SOAT uzb Royal"
                      value={watchModel}
                      onChange={(e) => setWatchModel(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Qulay sana</label>
                    <input
                      type="date"
                      className="form-input"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Qo‘shimcha izoh (ixtiyoriy)</label>
                  <textarea
                    rows="3"
                    className="form-input"
                    placeholder="Soatdagi holat yoki savolingizni qisqacha yozing..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                  Ustaga yozilishni tasdiqlash
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}