import './Location.css'

export default function Location() {
  return (
    <section id="location" className="location">
      <div className="location-inner">
        <div className="location-head">
          <div className="location-eyebrow">Bizni toping</div>
          <h2>Manzil va aloqa</h2>
        </div>
        <div className="location-grid">
          <div className="map-box">
            <iframe
              src="https://www.google.com/maps?q=Nurafshon+shashlik+markazi,+Guliston,+Sirdaryo&z=15&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
          <div className="location-cards">
            <div className="location-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <h3>Manzil</h3>
                <p>Guliston shahri, Sirdaryo viloyati, O'zbekiston</p>
              </div>
            </div>
            <div className="location-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <div>
                <h3>Ish vaqti</h3>
                <p>
                  Har kuni: 09:00 – 23:00
                  <br />
                  To'y va tadbirlar uchun maxsus vaqt kelishiladi
                </p>
              </div>
            </div>
            <div className="location-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .36 1.97.68 2.9a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.18-1.27a2 2 0 0 1 2.11-.45c.93.32 1.9.55 2.9.68A2 2 0 0 1 22 16.92Z" />
              </svg>
              <div>
                <h3>Telefon</h3>
                <p>
                  +998 90 123 45 67
                  <br />
                  +998 71 200 00 00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}