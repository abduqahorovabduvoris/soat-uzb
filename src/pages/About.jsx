import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MILESTONES = [
  {
    year: '2016',
    title: 'Ilk Butikning Ochilishi',
    subtitle: 'Toshkent • Shayxontohur',
    desc: 'SOAT uzb o‘z faoliyatini Toshkent markazidagi kichik, ammo nafis soat butikidan boshladi. Ilk kundan boshlab asosiy tamoyilimiz — faqat 100% original va sertifikatlangan soatlarni taqdim etish bo‘ldi.',
  },
  {
    year: '2019',
    title: 'Xususiy Servis Laboratoriyasi',
    subtitle: 'Shveytsariya uskunalari',
    desc: 'Mijozlarimizga mukammal xizmat ko‘rsatish maqsadida maxsus xronograf testerlar, germetiklik tekshirgichlar va ultrasonik tozalash uskunalari bilan jihozlangan ustaxonani ishga tushirdik.',
  },
  {
    year: '2022',
    title: 'Eksklyuziv Kolleksiyalar',
    subtitle: 'Cheklangan seriyalar',
    desc: 'Avtomatik mexanizmli, sapfir oynali va qo‘lda tikilgan Italiya charm kamarli maxsus kolleksiyalarni O‘zbekiston bozoriga olib kirdik.',
  },
  {
    year: '2026',
    title: 'Raqamli Showroom va VIP Yetkazish',
    subtitle: 'Butun O‘zbekiston bo‘ylab',
    desc: 'Bugun SOAT uzb minglab doimiy mijozlarga ega ishonchli brendga aylandi. Onlayn katalog, shaxsiy maslahatchi va tezkor yetkazib berish xizmati 24/7 ishlaydi.',
  },
];

const CRAFT_TABS = [
  {
    id: 'movement',
    label: 'Mexanizm Aniqligi',
    badge: 'CALIBRE & PRECISION',
    title: 'Shveytsariya va Yaponiya Kalibrlari',
    desc: 'Har bir soat yuragi — uning mexanizmi. Bizning katalogdagi avtomatik va kvarts kalibrlar kunlik aniqlik sinovidan o‘tkaziladi va uzoq yillar davomida barqaror ishlashni kafolatlaydi.',
    specs: [
      { key: 'Quvvat zaxirasi', val: '42 — 72 soat (Automatic)' },
      { key: 'Tebranish chastotasi', val: '28,800 vph (4 Hz)' },
      { key: 'Tekshiruv', val: 'Witschi Chronoscope standarti' },
    ],
  },
  {
    id: 'sapphire',
    label: 'Sapfir va 316L Po‘lat',
    badge: 'MATERIALS & ARMOR',
    title: 'Tirnalishga Chidamli Korpus va Oyna',
    desc: 'Soat kundalik hayotda o‘z jilosini yo‘qotmasligi uchun 9-darajali qattiqlikka ega sun’iy sapfir kristall hamda tibbiy darajadagi 316L zanglamaydigan po‘lat korpuslardan foydalaniladi.',
    specs: [
      { key: 'Oyna qattiqligi', val: 'Mohs shkalasi bo‘yicha 9/10' },
      { key: 'Qoplama', val: 'Anti-reflektiv (shu’la qaytarmaydigan)' },
      { key: 'Korpus materiali', val: '316L Surgical Stainless Steel' },
    ],
  },
  {
    id: 'water',
    label: 'Germetiklik (10–20 ATM)',
    badge: 'WATER RESISTANCE',
    title: 'Har Qanday Ob-havoga Tayyor Himoya',
    desc: 'Buraluvchi toj (screw-down crown) va uch qavatli silikon qistirmalar soat ichiga namlik va chang kirishini butunlay to‘sadi.',
    specs: [
      { key: 'Kundalik modellar', val: '5 ATM — 10 ATM (100 metr)' },
      { key: 'Diver kolleksiyasi', val: '20 ATM (200 metr chuqurlik)' },
      { key: 'Sinov usuli', val: 'Vakuum va bosim kamerasi' },
    ],
  },
];

export default function About() {
  const [activeYear, setActiveYear] = useState(MILESTONES[0].year);
  const [activeCraft, setActiveCraft] = useState(CRAFT_TABS[0].id);

  const selectedMilestone =
    MILESTONES.find((m) => m.year === activeYear) || MILESTONES[0];
  const selectedCraft =
    CRAFT_TABS.find((c) => c.id === activeCraft) || CRAFT_TABS[0];

  return (
    <div className="about-page">
      <style>{`
        @keyframes aboutReveal {
          from {
            opacity: 0;
            transform: translateY(26px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slowRotateGear {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes panelFade {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-page {
          padding-bottom: 30px;
        }

        /* HERO */
        .about-hero {
          position: relative;
          padding: 74px 0 68px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.14);
          background: radial-gradient(circle at 20% 10%, rgba(212, 175, 55, 0.1), transparent 55%);
          overflow: hidden;
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 44px;
        }

        .about-hero-text {
          animation: aboutReveal 0.65s ease;
        }

        .about-title {
          font-family: var(--font-display);
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          line-height: 1.16;
          margin: 14px 0 18px;
          color: #f8fafc;
        }

        .about-title span {
          background: linear-gradient(135deg, #fff5cf 0%, #d4af37 55%, #9b7414 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-lead {
          color: var(--text-secondary);
          font-size: 1.02rem;
          line-height: 1.75;
          margin-bottom: 28px;
        }

        .about-quote-box {
          border-left: 3px solid var(--gold);
          padding: 14px 18px;
          background: rgba(212, 175, 55, 0.06);
          border-radius: 0 14px 14px 0;
          color: #e2e8f0;
          font-size: 0.94rem;
          font-style: italic;
        }

        .about-hero-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.32);
          box-shadow: 0 28px 60px rgba(0, 0, 0, 0.7);
          animation: aboutReveal 0.8s ease;
        }

        .about-hero-card img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          display: block;
        }

        .about-hero-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 22px;
          background: linear-gradient(to top, rgba(8, 10, 15, 0.95) 10%, transparent 100%);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        /* STATS BAR */
        .about-stats {
          padding: 46px 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .stat-tile {
          background: linear-gradient(160deg, #161c2b 0%, #0f131d 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 20px;
          padding: 26px 22px;
          text-align: center;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .stat-tile:hover {
          transform: translateY(-6px);
          border-color: rgba(212, 175, 55, 0.5);
        }

        .stat-num {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 800;
          color: var(--gold);
          display: block;
          margin-bottom: 6px;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 0.88rem;
        }

        /* INTERACTIVE TIMELINE */
        .timeline-section {
          padding: 50px 0 70px;
        }

        .timeline-header {
          text-align: center;
          max-width: 660px;
          margin: 0 auto 38px;
        }

        .timeline-header h2 {
          font-family: var(--font-display);
          font-size: clamp(1.7rem, 3vw, 2.35rem);
          margin: 12px 0 10px;
        }

        .timeline-years {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .year-btn {
          padding: 12px 26px;
          border-radius: 99px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          background: rgba(20, 25, 38, 0.85);
          color: var(--text-secondary);
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.28s ease;
        }

        .year-btn:hover {
          border-color: var(--gold);
          color: #f8fafc;
        }

        .year-btn.active {
          background: linear-gradient(135deg, #e5c358 0%, #c59b27 100%);
          color: #080a0f;
          border-color: transparent;
          box-shadow: 0 10px 25px rgba(212, 175, 55, 0.35);
          transform: translateY(-2px);
        }

        .timeline-panel {
          max-width: 820px;
          margin: 0 auto;
          background: linear-gradient(145deg, #161c2b 0%, #0e121b 100%);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 24px;
          padding: 36px;
          position: relative;
          overflow: hidden;
          animation: panelFade 0.35s ease;
        }

        .timeline-bg-year {
          position: absolute;
          right: 24px;
          bottom: -14px;
          font-family: var(--font-display);
          font-size: 5.5rem;
          font-weight: 800;
          color: rgba(212, 175, 55, 0.07);
          pointer-events: none;
          user-select: none;
        }

        .timeline-panel h3 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          margin: 10px 0 12px;
          color: #f8fafc;
        }

        .timeline-panel p {
          color: #cbd5e1;
          line-height: 1.75;
          font-size: 0.97rem;
          max-width: 660px;
        }

        /* INTERACTIVE CRAFTSMANSHIP TABS */
        .craft-section {
          padding: 30px 0 75px;
        }

        .craft-box {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.24);
          border-radius: 26px;
          padding: 38px;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 34px;
          align-items: center;
        }

        .craft-tab-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .craft-tab-btn {
          text-align: left;
          padding: 18px 20px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(8, 10, 15, 0.55);
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.98rem;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .craft-tab-btn:hover {
          border-color: rgba(212, 175, 55, 0.4);
          color: #f8fafc;
        }

        .craft-tab-btn.active {
          background: rgba(212, 175, 55, 0.14);
          border-color: var(--gold);
          color: var(--gold);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
        }

        .craft-detail {
          background: rgba(8, 10, 15, 0.65);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 20px;
          padding: 30px;
          animation: panelFade 0.35s ease;
        }

        .craft-detail h3 {
          font-family: var(--font-display);
          font-size: 1.45rem;
          margin: 12px 0 12px;
          color: #f8fafc;
        }

        .craft-detail p {
          color: var(--text-secondary);
          font-size: 0.94rem;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .craft-spec-list {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .craft-spec-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.14);
          border-radius: 12px;
          padding: 12px 14px;
        }

        .craft-spec-item span {
          display: block;
          font-size: 0.74rem;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }

        .craft-spec-item strong {
          font-size: 0.86rem;
          color: var(--gold);
        }

        /* VALUES GRID */
        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 70px;
        }

        .value-card {
          background: linear-gradient(180deg, #151b29 0%, #0f131d 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 22px;
          padding: 28px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-6px);
          border-color: rgba(212, 175, 55, 0.5);
        }

        .gear-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: rgba(212, 175, 55, 0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .value-card:hover .gear-icon svg {
          animation: slowRotateGear 6s linear infinite;
        }

        .value-card h3 {
          font-family: var(--font-display);
          font-size: 1.15rem;
          margin-bottom: 10px;
        }

        .value-card p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.65;
        }

        /* CTA STRIP */
        .about-cta {
          background: linear-gradient(135deg, rgba(212, 175, 55, 0.16), rgba(16, 20, 30, 0.95));
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 26px;
          padding: 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        @media (max-width: 980px) {
          .about-hero-grid,
          .craft-box {
            grid-template-columns: 1fr;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .stats-grid,
          .craft-spec-list {
            grid-template-columns: 1fr;
          }
          .craft-box,
          .timeline-panel,
          .about-cta {
            padding: 24px 20px;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-text">
            <span className="gold-badge">SOAT uzb • BIZ HAQIMIZDA</span>
            <h1 className="about-title">
              Vaqtga Bo‘lgan Hurmat Va <span>Mukammallik Falsafasi</span>
            </h1>
            <p className="about-lead">
              2016-yildan buyon <strong>SOAT uzb</strong> O‘zbekistonda yuqori aniqlikdagi qo‘l soatlari madaniyatini rivojlantirib kelmoqda. Biz uchun soat — shunchaki vaqtni ko‘rsatuvchi buyum emas, balki egasining xarakteri, didi va muvaffaqiyat ramzidir.
            </p>
            <div className="about-quote-box">
              “Haqiqiy hashamat shovqin qilmaydi — u har bir soniyaning benuqson harakatida namoyon bo‘ladi.”
            </div>
          </div>

          <div className="about-hero-card">
            <img
              src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=80"
              alt="SOAT uzb ustaxonasi va mexanizmi"
            />
            <div className="about-hero-caption">
              <div>
                <div style={{ color: 'var(--gold)', fontSize: '0.76rem', fontWeight: 700, letterSpacing: '1.5px' }}>
                  TOSHKENT BUTIKI
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  10 yillik horologiya tajribasi
                </div>
              </div>
              <span className="gold-badge">EST. 2016</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat-tile">
            <span className="stat-num">10+</span>
            <span className="stat-label">Yillik bozor tajribasi</span>
          </div>
          <div className="stat-tile">
            <span className="stat-num">4 800+</span>
            <span className="stat-label">Mamnun mijozlar</span>
          </div>
          <div className="stat-tile">
            <span className="stat-num">100%</span>
            <span className="stat-label">Asl va tekshirilgan modellar</span>
          </div>
          <div className="stat-tile">
            <span className="stat-num">24 Oy</span>
            <span className="stat-label">To‘liq servis kafolati</span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TIMELINE */}
      <section className="timeline-section">
        <div className="container">
          <div className="timeline-header">
            <span className="gold-badge">TARIX VA RIVOJLANISH</span>
            <h2>SOAT uzb Rivojlanish Bosqichlari</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Yilni tanlang va brendimiz bosib o‘tgan muhim bosqichlar bilan tanishing.
            </p>
          </div>

          <div className="timeline-years">
            {MILESTONES.map((item) => (
              <button
                key={item.year}
                type="button"
                className={`year-btn ${activeYear === item.year ? 'active' : ''}`}
                onClick={() => setActiveYear(item.year)}
              >
                {item.year}
              </button>
            ))}
          </div>

          <div key={selectedMilestone.year} className="timeline-panel">
            <span className="gold-badge">{selectedMilestone.subtitle}</span>
            <h3>
              {selectedMilestone.year} — {selectedMilestone.title}
            </h3>
            <p>{selectedMilestone.desc}</p>
            <div className="timeline-bg-year">{selectedMilestone.year}</div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CRAFTSMANSHIP */}
      <section className="craft-section">
        <div className="container">
          <div className="craft-box">
            <div>
              <span className="gold-badge">TEXNOLOGIYA VA SIFAT</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  margin: '12px 0 18px',
                }}
              >
                Soatlarimizni Nima Ajratib Turadi?
              </h2>

              <div className="craft-tab-list">
                {CRAFT_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`craft-tab-btn ${activeCraft === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveCraft(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>

            <div key={selectedCraft.id} className="craft-detail">
              <span className="gold-badge">{selectedCraft.badge}</span>
              <h3>{selectedCraft.title}</h3>
              <p>{selectedCraft.desc}</p>

              <div className="craft-spec-list">
                {selectedCraft.specs.map((sp) => (
                  <div key={sp.key} className="craft-spec-item">
                    <span>{sp.key}</span>
                    <strong>{sp.val}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="container">
        <div className="values-grid">
          <div className="value-card">
            <div className="gear-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </div>
            <h3>Shaxsiy Yondashuv</h3>
            <p>
              Bilagingiz o‘lchami, kiyinish uslubingiz va byudjetingizga mos ideal modelni tanlashda mutaxassislarimiz yaqindan yordam beradi.
            </p>
          </div>

          <div className="value-card">
            <div className="gear-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3>Soxtalikdan Himoya</h3>
            <p>
              Har bir soat seriya raqami, rasmiy pasporti va muhrlangan kafolat taloni bilan topshiriladi.
            </p>
          </div>

          <div className="value-card">
            <div className="gear-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h3>Sovg‘abop Qadoqlash</h3>
            <p>
              Yaqinlaringiz yoki hamkorlaringiz uchun maxsus yog‘och quti, tabriknoma va bepul gravirovka xizmati mavjud.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta">
          <div>
            <span className="gold-badge">KOLLEKSIYA BILAN TANISHING</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginTop: '10px' }}>
              O‘zingizga mos soatni tanlashga tayyormisiz?
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/catalog" className="btn-gold">
              Katalogga o‘tish
            </Link>
            <Link to="/contact" className="btn-outline-gold">
              Butikka tashrif buyurish
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}