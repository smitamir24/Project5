import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import StorySection from './components/StorySection'
import ProductSection from './components/ProductSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <StorySection />
        <ProductSection />
      </main>
      <Footer />
    </>
  )
}
