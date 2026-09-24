import Loader from "./_components/Loader";
import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import IntroSection from "./_components/IntroSection";
import ProductsSection from "./_components/ProductsSection";
import ValuesSection from "./_components/ValuesSection";
import ContactSection from "./_components/ContactSection";
import Footer from "./_components/Footer";
import WhatsAppButton from "./_components/WhatsAppButton";
import BackToTop from "./_components/BackToTop";
import ScrollAnimations from "./_components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />

      <main>
        <Hero />
        <IntroSection />
        <ProductsSection />
        <ValuesSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
      
      <ScrollAnimations />
    </>
  );
}
