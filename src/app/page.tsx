import { HeroSection } from '@/components/home/hero-section'
import { FeaturedCategories } from '@/components/home/featured-categories'
import { FeaturedProducts } from '@/components/home/featured-products'
import { NewsletterSection } from '@/components/home/newsletter-section'
import { TrustBadges } from '@/components/home/trust-badges'
import { TestimonialSection } from '@/components/home/testimonial-section'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <div className='bg-slate-800 h-96 w-96 text-center text-red-500'>
        bonjour on teste la couleur
      </div>
      <HeroSection />
      <TrustBadges />
      <FeaturedCategories />
      <FeaturedProducts />
      <TestimonialSection />
      <NewsletterSection />
    </div>
  )
}