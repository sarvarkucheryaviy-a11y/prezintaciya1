import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: '',
    slides: '',
    details: '',
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));
    return () => reveals.forEach(el => observer.unobserve(el));
  }, []);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `🎯 *Yangi Buyurtma!*%0A%0A👤 Ism: ${formData.name}%0A📞 Tel: ${formData.phone}%0A📊 Tur: ${formData.type}%0A📄 Slaydlar: ${formData.slides}%0A💬 Tafsilotlar: ${formData.details}`;
    window.open(`https://t.me/+998959882421?text=${message}`, '_blank');
    setToast('✅ Telegram ochildi! Xabar yuboring.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="app">
      {/* ===== NAVBAR ===== */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          <img src="/logo.png" alt="Prezenter" className="nav-logo-img" />
          <span className="nav-logo-text">Prezenter</span>
        </a>
        <button className={`hamburger ${mobileMenu ? 'active' : ''}`} onClick={() => setMobileMenu(!mobileMenu)}>
          <span></span><span></span><span></span>
        </button>

        <div className={`nav-links ${mobileMenu ? 'open' : ''}`}>
          <a href="#xizmatlar" className="nav-link" onClick={() => setMobileMenu(false)}>Xizmatlar</a>
          <a href="#namunalar" className="nav-link" onClick={() => setMobileMenu(false)}>Namunalar</a>
          <a href="#narxlar" className="nav-link" onClick={() => setMobileMenu(false)}>Narxlar</a>
          <a href="#buyurtma" className="nav-cta" onClick={() => setMobileMenu(false)}>📞 Buyurtma berish</a>
        </div>
      </nav>

      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}

      {/* ===== HERO ===== */}
      <section className="hero" id="bosh">
        <div className="hero-bg">
          <div className="hero-bg-orb"></div>
          <div className="hero-bg-orb"></div>
          <div className="hero-bg-orb"></div>
          <div className="hero-grid"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Buyurtma qabul qilinmoqda
          </div>

          <h1 className="hero-title">
            Chiroyli <span className="hero-title-gradient">Prezentatsiyalar</span> Biz Tomondan
          </h1>

          <p className="hero-desc">
            Professional prezentatsiyalar kerakmi? Biz sizning g'oyalaringizni ajoyib
            slaydlarga aylantiramiz. Siz buyurtma bering — biz yaratamiz!
          </p>

          <div className="hero-actions">
            <a href="#buyurtma" className="btn-primary">
              🚀 Buyurtma berish
            </a>
            <a href="#namunalar" className="btn-secondary">
              👀 Ishlarimizni ko'rish
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">50+</div>
              <div className="hero-stat-label">Bajarilgan loyihalar</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">100%</div>
              <div className="hero-stat-label">Mijozlar mamnuniyati</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">24h</div>
              <div className="hero-stat-label">Tezkor bajarish</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section services" id="xizmatlar">
        <div className="section-header reveal">
          <div className="section-label">Xizmatlar</div>
          <h2 className="section-title">Nimalar Qila Olamiz?</h2>
          <p className="section-desc">
            Har qanday mavzuda professional prezentatsiyalar tayyorlaymiz
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card reveal" style={{'--card-accent': '#7c5cfc', '--card-bg': 'rgba(124,92,252,0.12)'}}>
            <div className="service-icon">🎓</div>
            <h3 className="service-title">O'quv Prezentatsiyalar</h3>
            <p className="service-desc">
              Universitet, maktab va kurslar uchun taqdimotlar. Ilmiy ishlar, referat va diplom loyihalar uchun.
            </p>
          </div>

          <div className="service-card reveal" style={{'--card-accent': '#4ecdc4', '--card-bg': 'rgba(78,205,196,0.12)'}}>
            <div className="service-icon">💼</div>
            <h3 className="service-title">Biznes Prezentatsiyalar</h3>
            <p className="service-desc">
              Biznes-plan, startup pitch, investorlar uchun professional taqdimotlar.
            </p>
          </div>

          <div className="service-card reveal" style={{'--card-accent': '#ff6b6b', '--card-bg': 'rgba(255,107,107,0.12)'}}>
            <div className="service-icon">🎨</div>
            <h3 className="service-title">Kreativ Dizayn</h3>
            <p className="service-desc">
              Zamonaviy, chiroyli va premium dizaynli slaydlar. Animatsiya va maxsus effektlar bilan.
            </p>
          </div>

          <div className="service-card reveal" style={{'--card-accent': '#feca57', '--card-bg': 'rgba(254,202,87,0.12)'}}>
            <div className="service-icon">📊</div>
            <h3 className="service-title">Infografika</h3>
            <p className="service-desc">
              Ma'lumotlarni chiroyli grafik va diagrammalar orqali tushuntirish.
            </p>
          </div>

          <div className="service-card reveal" style={{'--card-accent': '#ff9ff3', '--card-bg': 'rgba(255,159,243,0.12)'}}>
            <div className="service-icon">🖼️</div>
            <h3 className="service-title">Shablonlar</h3>
            <p className="service-desc">
              Tayyor shablonlar yoki maxsus dizayn. PowerPoint, Google Slides va Keynote uchun.
            </p>
          </div>

          <div className="service-card reveal" style={{'--card-accent': '#48dbfb', '--card-bg': 'rgba(72,219,251,0.12)'}}>
            <div className="service-icon">⚡</div>
            <h3 className="service-title">Tezkor Buyurtma</h3>
            <p className="service-desc">
              Shoshilinch buyurtmalar? 24 soat ichida tayyorlab beramiz. Express xizmat!
            </p>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section how-it-works">
        <div className="section-header reveal">
          <div className="section-label">Jarayon</div>
          <h2 className="section-title">Qanday Ishlaydi?</h2>
          <p className="section-desc">3 oddiy qadam bilan buyurtma bering</p>
        </div>

        <div className="steps-container reveal">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3 className="step-title">Buyurtma bering</h3>
            <p className="step-desc">Telegram orqali yoki formani to'ldiring. Mavzu va talablarni yozing.</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3 className="step-title">Biz yaratamiz</h3>
            <p className="step-desc">Professional dizaynerlar sizning prezentatsiyangizni tayyorlashadi.</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3 className="step-title">Tayyor!</h3>
            <p className="step-desc">Tayyor faylni oling va prezentatsiyangizni namoyish qiling.</p>
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO ===== */}
      <section className="section portfolio" id="namunalar">
        <div className="section-header reveal">
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Bizning Ishlarimiz</h2>
          <p className="section-desc">Oldingi bajarilgan loyihalardan namunalar</p>
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-card reveal">
            <div className="portfolio-preview" style={{background: 'linear-gradient(135deg, #0c0c1d, #2d1b69)'}}>
              <div className="portfolio-preview-content">
                <div className="portfolio-preview-title">Startup Pitch</div>
                <div className="portfolio-preview-subtitle">Investorlar uchun taqdimot</div>
              </div>
            </div>
            <div className="portfolio-info">
              <div className="portfolio-category">Biznes</div>
              <div className="portfolio-name">Texnologik startup loyihasi</div>
            </div>
          </div>

          <div className="portfolio-card reveal">
            <div className="portfolio-preview" style={{background: 'linear-gradient(135deg, #0d3b66, #1a6b8a)'}}>
              <div className="portfolio-preview-content">
                <div className="portfolio-preview-title">Ilmiy Tadqiqot</div>
                <div className="portfolio-preview-subtitle">Universitet diplom ishi</div>
              </div>
            </div>
            <div className="portfolio-info">
              <div className="portfolio-category">Ta'lim</div>
              <div className="portfolio-name">Biologiya bo'yicha tadqiqot</div>
            </div>
          </div>

          <div className="portfolio-card reveal">
            <div className="portfolio-preview" style={{background: 'linear-gradient(135deg, #1a0a2e, #e94560)'}}>
              <div className="portfolio-preview-content">
                <div className="portfolio-preview-title">Marketing Plan</div>
                <div className="portfolio-preview-subtitle">Kompaniya strategiyasi</div>
              </div>
            </div>
            <div className="portfolio-info">
              <div className="portfolio-category">Marketing</div>
              <div className="portfolio-name">Raqamli marketing strategiya</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="section pricing" id="narxlar">
        <div className="section-header reveal">
          <div className="section-label">Narxlar</div>
          <h2 className="section-title">Qulay Narxlar</h2>
          <p className="section-desc">Har qanday budjetga mos variantlar</p>
        </div>

        <div className="pricing-grid reveal">
          <div className="price-card">
            <h3 className="price-name">Oddiy</h3>
            <div className="price-amount">10 000</div>
            <div className="price-currency">so'm / slayd</div>
            <ul className="price-features">
              <li>5-10 ta slayd</li>
              <li>Oddiy dizayn</li>
              <li>Matn joylash</li>
              <li>1 kun ichida tayyor</li>
            </ul>
            <a href="#buyurtma" className="price-btn outline">Buyurtma berish</a>
          </div>

          <div className="price-card featured">
            <h3 className="price-name">Professional</h3>
            <div className="price-amount">15 000</div>
            <div className="price-currency">so'm / slayd</div>
            <ul className="price-features">
              <li>10-20 ta slayd</li>
              <li>Premium dizayn</li>
              <li>Infografika va diagrammalar</li>
              <li>Animatsiyalar</li>
              <li>1 kun ichida tayyor</li>
            </ul>
            <a href="#buyurtma" className="price-btn primary">Buyurtma berish</a>
          </div>

          <div className="price-card">
            <h3 className="price-name">VIP</h3>
            <div className="price-amount">20 000</div>
            <div className="price-currency">so'm / slayd</div>
            <ul className="price-features">
              <li>Cheksiz slaydlar</li>
              <li>Eksklyuziv dizayn</li>
              <li>Video va 3D elementlar</li>
              <li>Bepul tuzatishlar</li>
              <li>Express 12 soat</li>
            </ul>
            <a href="#buyurtma" className="price-btn outline">Buyurtma berish</a>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="section contact" id="buyurtma">
        <div className="contact-container">
          <div className="contact-info reveal">
            <h2>Buyurtma Berish <span className="hero-title-gradient">Juda Oson!</span></h2>
            <p className="contact-info-desc">
              Telegramga yozing yoki qo'ng'iroq qiling — biz tezda javob beramiz va prezentatsiyangizni tayyorlaymiz.
            </p>

            <div className="contact-methods">
              <a href="https://t.me/+998959882421" target="_blank" rel="noopener" className="contact-method">
                <div className="contact-method-icon telegram">✈️</div>
                <div className="contact-method-text">
                  <div className="contact-method-label">Telegram — Buyurtma uchun</div>
                  <div className="contact-method-value">+998 95 988 24 21</div>
                </div>
                <span className="contact-method-arrow">→</span>
              </a>

              <a href="tel:+998959882421" className="contact-method">
                <div className="contact-method-icon phone">📞</div>
                <div className="contact-method-text">
                  <div className="contact-method-label">Telefon — Buyurtma</div>
                  <div className="contact-method-value">+998 95 988 24 21</div>
                </div>
                <span className="contact-method-arrow">→</span>
              </a>

              <a href="tel:+998909722421" className="contact-method">
                <div className="contact-method-icon phone">📞</div>
                <div className="contact-method-text">
                  <div className="contact-method-label">Qo'shimcha telefon</div>
                  <div className="contact-method-value">+998 90 972 24 21</div>
                </div>
                <span className="contact-method-arrow">→</span>
              </a>
            </div>
          </div>

          <div className="reveal">
            <form className="order-form-card" onSubmit={handleSubmit}>
              <h3 className="order-form-title">📝 Buyurtma formasi</h3>
              <p className="order-form-desc">To'ldiring va Telegram orqali yuboring</p>

              <div className="form-group">
                <label className="form-label">Ismingiz</label>
                <input className="form-input" type="text" placeholder="Ismingizni kiriting"
                  value={formData.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefon raqam</label>
                <input className="form-input" type="tel" placeholder="+998 __ ___ __ __"
                  value={formData.phone}
                  onChange={(e) => handleFormChange('phone', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Prezentatsiya turi</label>
                <select className="form-select"
                  value={formData.type}
                  onChange={(e) => handleFormChange('type', e.target.value)}
                  required
                >
                  <option value="">Tanlang...</option>
                  <option value="O'quv">🎓 O'quv prezentatsiya</option>
                  <option value="Biznes">💼 Biznes prezentatsiya</option>
                  <option value="Kreativ">🎨 Kreativ dizayn</option>
                  <option value="Infografika">📊 Infografika</option>
                  <option value="Boshqa">📄 Boshqa</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Slaydlar soni</label>
                <input className="form-input" type="text" placeholder="Masalan: 10-15 ta"
                  value={formData.slides}
                  onChange={(e) => handleFormChange('slides', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Qo'shimcha tafsilotlar</label>
                <textarea className="form-textarea" placeholder="Mavzu, talablar, deadline..."
                  value={formData.details}
                  onChange={(e) => handleFormChange('details', e.target.value)}
                />
              </div>

              <button type="submit" className="form-submit">
                🚀 Telegramga yuborish
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/logo.png" alt="Prezenter" className="footer-logo-img" />
            <span className="footer-logo-text">Prezenter</span>
          </div>
          <p className="footer-copy">© 2026 Prezenter. Barcha huquqlar himoyalangan.</p>
          <div className="footer-links">
            <a href="#xizmatlar" className="footer-link">Xizmatlar</a>
            <a href="#narxlar" className="footer-link">Narxlar</a>
            <a href="#buyurtma" className="footer-link">Aloqa</a>
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App
