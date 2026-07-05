import React from 'react'
import Header from '../components/Header'
import SymptomChecker from '../components/SymptomChecker'
import TrustSignals from '../components/TrustSignals'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Testimonials from '../components/Testimonials'
import Banner from '../components/Banner'
import ScrollRevealSection from '../components/animations/ScrollRevealSection'

const Home = () => {
  return (
    <div className="relative flex flex-col z-[2]">
      <Header />

      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
        <ScrollRevealSection staggerSelector=".glass-card, .card">
          <SymptomChecker />
        </ScrollRevealSection>

        <ScrollRevealSection staggerSelector=".glass-card">
          <TrustSignals />
        </ScrollRevealSection>

        <ScrollRevealSection staggerSelector=".glass-card, .card">
          <SpecialityMenu />
        </ScrollRevealSection>

        <ScrollRevealSection staggerSelector=".glass-card, .card">
          <TopDoctors />
        </ScrollRevealSection>

        <ScrollRevealSection>
          <Testimonials />
        </ScrollRevealSection>

        <ScrollRevealSection staggerSelector="[data-reveal-banner]">
          <Banner />
        </ScrollRevealSection>
      </div>
    </div>
  )
}

export default Home
