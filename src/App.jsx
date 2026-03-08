import Cursor from './components/Cursor'
import AmbientFX from './components/AmbientFX'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Clients from './components/Clients'
import About from './components/About'
import Work from './components/Work'
import Process from './components/Process'
import Testimonial from './components/Testimonial'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-shell">
      <AmbientFX />
      <Cursor />
      <Navbar />
      <main className="app-content">
        <Hero />
        <MarqueeStrip />
        <Clients />
        <About />
        <Work />
        <Process />
        <Testimonial />
        <Contact />
      </main>
      <div className="app-content">
        <Footer />
      </div>
    </div>
  )
}

