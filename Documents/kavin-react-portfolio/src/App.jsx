import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import ImageCarousel from './components/ImageCarousel'
import Navbar from './components/Navbar'
import WidgetsSection from './components/WidgetsSection'
import Testimonials from './components/Testimonials'
import TemplatesSection from './components/TemplatesSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className='relative bg-white text-gray-900 overflow-x-hidden'>
      {/* Navigation */}
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Content Sections */}
      <div className='relative z-10'>
        <div className='bg-white'>
          <section id='about'>
            <About />
          </section>
        </div>
        
        <div className='bg-gray-50'>
          <section id='widgets'>
            <WidgetsSection />
          </section>
        </div>
        
        <div className='bg-white'>
          <section id='projects'>
            <Projects />
            <ImageCarousel />
          </section>
        </div>
        
        <div className='bg-gray-50'>
          <section id='templates'>
            <TemplatesSection />
          </section>
        </div>
        
        <div className='bg-white'>
          <section id='testimonials'>
            <Testimonials />
          </section>
        </div>
        
        <div className='bg-gray-50'>
          <section id='experience'>
            <Experience />
          </section>
        </div>
        
        <div className='bg-white'>
          <section id='contact'>
            <Contact />
          </section>
        </div>
        
        <Footer />
      </div>
    </div>
  )
}

export default App
