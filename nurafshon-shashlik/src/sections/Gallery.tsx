import './Gallery.css'
import { images } from '../data/images'

const galleryItems = [
  { label: 'Shashlik gril', img: images.gallery1, big: true },
  { label: 'Tovuq shashlik', img: images.gallery2 },
  { label: 'Olovda pishirish', img: images.gallery3 },
  { label: 'Tashqi terrasa', img: images.gallery4, tall: true },
  { label: "To'y zali", img: images.gallery5, wide: true },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery-inner">
        <div className="gallery-head">
          <div className="gallery-eyebrow">Lavhalar</div>
          <h2>Galereya</h2>
          <p>
            Vaqtinchalik bepul rasmlar bilan to'ldirilgan — keyinroq o'z
            rasmlaringizga almashtirasiz.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div
              className={`gallery-item ${item.big ? 'big' : ''} ${
                item.tall ? 'tall' : ''
              } ${item.wide ? 'wide' : ''}`}
              key={i}
              style={{ backgroundImage: `url(${item.img})` }}
            >
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}