import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans text-gray-900 bg-ivory min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
