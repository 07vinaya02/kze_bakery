import cakesImg from "@/assets/product-cakes.jpg";
import weddingImg from "@/assets/special-wedding.jpg";
import anniversaryImg from "@/assets/special-anniversary.jpg";

const specials = [
  { image: cakesImg, title: "Birthday Cakes", desc: "Make birthdays unforgettable with our custom-designed cakes." },
  { image: weddingImg, title: "Wedding Cakes", desc: "Elegant multi-tier cakes for your dream wedding day." },
  { image: anniversaryImg, title: "Anniversary Cakes", desc: "Celebrate love with our beautifully crafted anniversary cakes." },
];

const WHATSAPP_URL = "https://wa.me/919876543210?text=Hello%20New%20Bakery%20Kanhangad%2C%20I%20want%20to%20order%20a%20custom%20cake.";

const SpecialOrdersSection = () => (
  <section id="special" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
        Special Orders
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Custom cakes crafted to perfection for your special moments
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {specials.map((s) => (
          <div key={s.title} className="group relative rounded-xl overflow-hidden shadow-md">
            <img
              src={s.image}
              alt={s.title}
              loading="lazy"
              width={640}
              height={640}
              className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bakery-dark/80 via-transparent to-transparent flex flex-col justify-end p-6">
              <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">{s.title}</h3>
              <p className="text-primary-foreground/80 text-sm mb-3">{s.desc}</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity w-fit"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SpecialOrdersSection;
