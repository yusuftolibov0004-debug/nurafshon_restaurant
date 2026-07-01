import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c1 3-2 4-2 7a4 4 0 0 0 8 0c0-1-.5-2-1-2 1 4-1 5-2 5-2 0-2-2-1-3 .8-.8 1-2 1-3 0-3-2-4-3-4Zm-4 9c0 4 2.5 7 5 8 1-1 2-2 2-4 0-1-.6-1.6-1-2 .3 1.5-.6 2.5-1.5 2.5C11 15.5 9.5 14 9.5 12c0-.4.1-.7.2-1H8Z" />
              </svg>
              NURAFSHON
            </div>
            <p>
              O'zbek milliy taomlari va shashlikning eng yaxshi ta'mi — olov
              va an'ana uyg'unligida.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigatsiya</h4>
            <a href="#about">Biz haqimizda</a>
            <a href="#menu">Menyu</a>
            <a href="#gallery">Galereya</a>
            <a href="#reserve">Bron qilish</a>
          </div>

          <div className="footer-col">
            <h4>Aloqa</h4>
            <p>+998 90 123 45 67</p>
            <p>info@nurafshon-shashlik.uz</p>
            <p>Guliston shahri, Sirdaryo vil.</p>
          </div>

          <div className="footer-col">
            <h4>Ijtimoiy tarmoqlar</h4>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a href="#" aria-label="Telegram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7Z" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Nurafshon Shashlik Markazi. Barcha huquqlar himoyalangan.</p>
          <p>Saytni yaratdi — siz uchun, sevgi bilan 🔥</p>
        </div>
      </div>
    </footer>
  )
}