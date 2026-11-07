import React from 'react'
import Home from '../pages/Home'
import Services from '../pages/Services'
import AboutUs from '../pages/AboutUs'
import Contact from '../pages/Contact'
import Projects from '../pages/Projects'
// import Reviews from '../pages/Reviews'


function MainPages() {
  return (
    <div className=''>
      <main className="min-h-screen">
        <section id="home" className="min-h-screen scroll-mt-24">
          <Home />
        </section>
        {/* <section id="services" className="min-h-screen scroll-mt-24">
          <Services />
        </section> */}
        <section id="pricing" className="min-h-screen scroll-mt-24">
          <Projects />
        </section>
        <section id="about" className="min-h-screen scroll-mt-24">
          <AboutUs />
        </section>
        <section id="contact" className="min-h-screen scroll-mt-24  mx-5 md:mx-65">
          <Contact />
        </section>
        {/* <section id="reviews" className="min-h-screen scroll-mt-24  mx-5 md:mx-65">
          <Reviews />
        </section> */}
      </main>
    </div>
  )
}

export default MainPages