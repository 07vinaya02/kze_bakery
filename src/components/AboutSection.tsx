import { Cake, Leaf, Heart } from "lucide-react";

const features = [
  { icon: Cake, title: "Fresh Daily Baking", desc: "Everything is baked fresh every single morning for maximum taste and quality." },
  { icon: Leaf, title: "Quality Ingredients", desc: "We use only the finest, locally-sourced ingredients in all our products." },
  { icon: Heart, title: "Custom Cakes", desc: "Personalized cakes for birthdays, weddings, anniversaries and all occasions." },
];

const AboutSection = () => (
  <section id="about" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
        About New Bakery Kanhangad
      </h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
        Located in the heart of Kanhangad, Kasaragod, we have been serving the finest baked goods
        to our community with passion and dedication. Every item is crafted with love and the best ingredients.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f) => (
          <div key={f.title} className="bg-background rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <f.icon className="text-primary" size={28} />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
