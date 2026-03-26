import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import FeaturesChess from './components/FeaturesChess'
import FeaturesGrid from './components/FeaturesGrid'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturesChess />
      <FeaturesGrid />
      <Stats />
      <Testimonials />
    </>
  )
}
