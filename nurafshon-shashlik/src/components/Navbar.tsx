import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">NURAFSHON</div>
        <nav className="navbar-links">
          <a href="#about">Biz haqimizda</a>
          <a href="#menu">Menyu</a>
          <a href="#gallery">Galereya</a>
          <a href="#location">Manzil</a>
        </nav>
        <a href="#reserve" className="navbar-cta">
          Stol band qilish
        </a>
      </div>
    </header>
  )
}