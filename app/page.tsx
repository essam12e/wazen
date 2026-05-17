import { LandingHeader } from '@/components/landing/landing-header'
import { HeroSection } from '@/components/landing/hero-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { WhyWazenSection } from '@/components/landing/why-wazen-section'
import { AboutSection } from '@/components/landing/about-section'
import { CTASection } from '@/components/landing/cta-section'
import { LandingFooter } from '@/components/landing/landing-footer'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <WhyWazenSection />
        <AboutSection />
        <CTASection />
      </main>
      <LandingFooter />
    </div>
  )
}
