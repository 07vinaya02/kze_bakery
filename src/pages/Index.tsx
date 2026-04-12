import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import SpecialOrdersSection from "@/components/SpecialOrdersSection";
import GallerySection from "@/components/GallerySection";
import ContactForm from "@/components/ContactForm";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="scroll-smooth">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ProductsSection />
    <SpecialOrdersSection />
    <GallerySection />
    <ContactForm />
    <LocationSection />
    <Footer />
  </div>
);

export default Index;
