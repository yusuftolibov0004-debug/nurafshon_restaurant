import './WhyUs.css'

const features = [
  {
    title: "Ko'mirda pishirish",
    desc: "Faqat tabiiy ko'mirda, qo'lda aylantirilgan shishlarda, asl ta'mni saqlab qolish uchun.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M4.9 4.9l2.8 2.8M2 12h4M4.9 19.1l2.8-2.8M12 18v4M19.1 19.1l-2.8-2.8M22 12h-4M19.1 4.9l-2.8 2.8" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: 'Tez xizmat',
    desc: 'Buyurtmangiz 15-20 daqiqa ichida stolingizga yetkaziladi.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
  },
  {
    title: 'Katta va qulay zallar',
    desc: "Oilaviy, biznes va to'y tadbirlari uchun alohida zallar mavjud.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21l4-4 4 4M3 11l9-8 9 8M5 11v10h14V11" />
      </svg>
    ),
  },
  {
    title: 'Sifat kafolati',
    desc: 'Har kuni yangi mahsulotlar va qat\'iy gigiyena nazorati.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 7L9 18l-5-5" />
      </svg>
    ),
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="why">
      <div className="why-inner">
        <div className="why-head">
          <div className="why-eyebrow">Nima uchun biz</div>
          <h2>Afzalliklarimiz</h2>
        </div>
        <div className="why-grid">
          {features.map((f) => (
            <div className="why-card" key={f.title}>
              <div className="why-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}