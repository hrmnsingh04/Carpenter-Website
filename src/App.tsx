import React from "react"
import Navbar from "./components/navbar/Navbar"
import Hero from "./sections/Hero"
import BeforeAfter from "./sections/BeforeAfter"
import AIDesigner from "./sections/AIDesigner"
import Portfolio from "./sections/Portfolio"
import About from "./sections/About"
import Inquiry from "./sections/Inquiry"
import Footer from "./components/footer/Footer"
import FloatingActionWidget from "./components/common/FloatingActionWidget"

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 selection:bg-amber-200 selection:text-amber-950 font-sans">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <BeforeAfter />
        <AIDesigner />
        <Portfolio />
        <About />
        <Inquiry />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive Elements */}
      <FloatingActionWidget />
    </div>
  )
}

export default App