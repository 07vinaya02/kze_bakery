const LocationSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
        Visit Us
      </h2>
      <p className="text-center text-muted-foreground mb-8">
        📍 Kanhangad, Kasaragod, Kerala
      </p>
      <div className="rounded-xl overflow-hidden shadow-md max-w-4xl mx-auto">
        <iframe
          title="New Bakery Kanhangad Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31056.98!2d75.07!3d12.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba4cf1e0e0e0e0f%3A0x0!2sKanhangad%2C+Kerala!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

export default LocationSection;
