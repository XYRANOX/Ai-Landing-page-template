import React from 'react'
import Navbar from './components/main/Navbar'
import StartSection from './components/main/StartSection'
import Collaboration from './components/main/Collaboration'
import Services from './components/main/Services'
import FeaturesSection from './components/main/FeaturesSection'
import HowItWorksSection from './components/main/HowItWorksSection'
import TestimonialsSection from './components/main/Tetimonials'
import PricingSection from './components/main/Pricing'
import Footer from './components/main/Footer'

const MainPage = () => {
  return (
    <div className='bg-[#06031B] max-w-screen'>
         <Navbar />
         <StartSection />
         <Collaboration />
         <Services />
         <FeaturesSection />
         <HowItWorksSection />
         <TestimonialsSection/>
         <PricingSection />
         <Footer />
    </div>
  )
}

export default MainPage