const Footer = () => (
  <footer className="bg-bakery-dark py-10 text-primary-foreground/80">
    <div className="container mx-auto px-4 text-center">
      <h3 className="font-display text-xl font-bold text-primary-foreground mb-2">New Bakery Kanhangad</h3>
      <p className="text-sm mb-4">Kanhangad, Kasaragod, Kerala</p>
      <div className="flex justify-center gap-6 mb-4 text-sm">
        <a href="#home" className="hover:text-accent transition-colors">Home</a>
        <a href="#about" className="hover:text-accent transition-colors">About</a>
        <a href="#products" className="hover:text-accent transition-colors">Products</a>
        <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
      </div>
      <p className="text-xs text-primary-foreground/50">© {new Date().getFullYear()} New Bakery Kanhangad. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
