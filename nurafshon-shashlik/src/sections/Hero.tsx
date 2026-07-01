import './Hero.css'
import EmberParticles from '../components/EmberParticles'

export default function Hero() {
  return (
    <section className="hero">
      <EmberParticles />
      <div className="hero-content">
        <h1>NURAFSHON</h1>
        <p>Cho'g'da pishgan, yurakdan tortilgan ta'm</p>
        <button>Stol band qilish</button>
      </div>
    </section>
  )
}