import Header from "@/components/header"
import Hero from "@/components/hero"
import Products from "@/components/products"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Products />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
