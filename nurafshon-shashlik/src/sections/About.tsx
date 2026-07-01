import './About.css'
import { images } from '../data/images'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div
          className="about-art"
          style={{ backgroundImage: `url(${images.about})` }}
        ></div>
        <div className="about-copy">
          <div className="about-eyebrow">Bizning hikoyamiz</div>
          <p className="about-lead">
            Har bir taom — avlodlardan o'tib kelgan retseptlar va olov bilan
            ishlashning haqiqiy san'ati.
          </p>
          <p>
            Nurafshon Shashlik Markazi o'z eshiklarini ochganidan beri
            mintaqadagi eng sara go'sht mahsulotlari, dimlangan ziravorlar va
            qo'lda tayyorlangan non bilan mehmonlarni kutib oladi. Bizning
            oshpazlarimiz har bir shishni diqqat bilan, an'anaviy ko'mir gril
            usulida tayyorlaydi.
          </p>
          <ul className="about-features">
            <li>Faqat tanlangan, yangi go'sht mahsulotlari</li>
            <li>An'anaviy ko'mirda pishirish texnologiyasi</li>
            <li>200 kishigacha sig'imli oilaviy va to'y zallari</li>
            <li>Bepul avtoturargoh va tez xizmat ko'rsatish</li>
          </ul>
        </div>
      </div>
    </section>
  )
}