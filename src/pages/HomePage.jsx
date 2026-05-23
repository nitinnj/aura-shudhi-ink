import HeroVideo          from '../components/sections/HeroVideo'
import QuoteBlock         from '../components/sections/QuoteBlock'
import AboutPreview       from '../components/sections/AboutPreview'
import ServicesStrip      from '../components/sections/ServicesStrip'
import HealingPhilosophy  from '../components/sections/HealingPhilosophy'
import GallerySection     from '../components/sections/GallerySection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import MoonCallout        from '../components/sections/MoonCallout'

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <QuoteBlock
        quote="The Ganga does not merely cleanse the body — she dissolves what the soul no longer needs."
        author="Anita Shah"
      />
      <AboutPreview />
      <ServicesStrip />
      <HealingPhilosophy />
      <GallerySection />
      <TestimonialsSection />
      <MoonCallout />
    </>
  )
}