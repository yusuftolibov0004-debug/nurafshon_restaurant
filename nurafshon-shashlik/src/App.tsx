import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Menu from './sections/Menu'
import WhyUs from './sections/WhyUs'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import Reserve from './sections/Reserve'
import Location from './sections/Location'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Reserve />
      <Location />
      <Footer />
    </div>
  )
}

export default App