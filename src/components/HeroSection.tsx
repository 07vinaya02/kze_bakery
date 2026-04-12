import heroImg from "@/assets/hero-bakery.jpg";

const WHATSAPP_URL = "https://wa.me/919876543210?text=Hello%20New%20Bakery%20Kanhangad%2C%20I%20would%20like%20to%20place%20an%20order.";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroImg}
      alt="Freshly baked goods at New Bakery Kanhangad"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-bakery-dark/60" />
    <div className="relative z-10 text-center px-4 max-w-3xl animate-fade-in-up">
      <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground text-shadow-hero mb-4">
        Freshly Baked Happiness in Kanhangad
      </h1>
      <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 font-light">
        Cakes, Snacks, and More – Made with Love
      </p>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-bold hover:scale-105 transition-transform shadow-lg"
      >
        🛒 Order Now
      </a>
    </div>
  </section>
);

export default HeroSection;
