import Nav from '@/components/nav'
import Hero from '@/components/hero'
import Problem from '@/components/problem'
import System from '@/components/system'
import Features from '@/components/features'
import Benefits from '@/components/benefits'
import Stats from '@/components/stats'
import Testimonials from '@/components/testimonials'
import Process from '@/components/process'
import FAQ from '@/components/faq'
import Pricing from '@/components/pricing'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
    return (
        <main>
            <Nav />
            <Hero />
            <Problem />
            <System />
            <Features />
            <Benefits />
            <Stats />
            <Testimonials />
            <Process />
            <FAQ />
            <Pricing />
            <CTA />
            <Footer />
        </main>
    )
}
