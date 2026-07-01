import { useState } from 'react'
import type { FormEvent } from 'react'
import './Reserve.css'

export default function Reserve() {
  const [status, setStatus] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("Rahmat! So'rovingiz qabul qilindi, tez orada siz bilan bog'lanamiz.")
    e.currentTarget.reset()
  }

  return (
    <section id="reserve" className="reserve">
      <div className="reserve-inner">
        <div className="reserve-box">
          <div className="reserve-copy">
            <div className="reserve-eyebrow">Bron qilish</div>
            <h2>Stolingizni hoziroq band qiling</h2>
            <p>
              Quyidagi shaklni to'ldiring — operatorimiz tez orada siz bilan
              bog'lanadi va joyni tasdiqlaydi.
            </p>
            <div className="reserve-info">
              <div className="reserve-info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .36 1.97.68 2.9a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.18-1.27a2 2 0 0 1 2.11-.45c.93.32 1.9.55 2.9.68A2 2 0 0 1 22 16.92Z" />
                </svg>
                <div>
                  +998 90 123 45 67
                  <small>Har kuni 09:00 – 23:00</small>
                </div>
              </div>
              <div className="reserve-info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  Markaziy ko'cha
                  <small>Guliston shahri, Sirdaryo viloyati</small>
                </div>
              </div>
            </div>
          </div>

          <form className="reserve-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div>
                <label>Ism familiya</label>
                <input type="text" placeholder="Ismingiz" required />
              </div>
              <div>
                <label>Telefon</label>
                <input type="tel" placeholder="+998 __ ___ __ __" required />
              </div>
            </div>
            <div className="form-row">
              <div>
                <label>Sana</label>
                <input type="date" required />
              </div>
              <div>
                <label>Vaqt</label>
                <input type="time" required />
              </div>
            </div>
            <div>
              <label>Mehmonlar soni</label>
              <select>
                <option>1-2 kishi</option>
                <option>3-5 kishi</option>
                <option>6-10 kishi</option>
                <option>10+ kishi (tadbir)</option>
              </select>
            </div>
            <div>
              <label>Qo'shimcha izoh</label>
              <textarea placeholder="Maxsus istaklaringiz bo'lsa yozing..."></textarea>
            </div>
            <button type="submit" className="reserve-btn">
              Bron qilish →
            </button>
            <div className="form-status">{status}</div>
          </form>
        </div>
      </div>
    </section>
  )
}