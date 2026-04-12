import ProductCard from "./ProductCard";
import cakesImg from "@/assets/product-cakes.jpg";
import pastriesImg from "@/assets/product-pastries.jpg";
import breadImg from "@/assets/product-bread.jpg";
import puffsImg from "@/assets/product-puffs.jpg";
import cookiesImg from "@/assets/product-cookies.jpg";
import icecreamImg from "@/assets/product-icecream.jpg";

const products = [
  { image: cakesImg, name: "Cakes", description: "Birthday, wedding & custom cakes for every occasion." },
  { image: pastriesImg, name: "Pastries", description: "Flaky croissants, eclairs, and cream-filled delights." },
  { image: breadImg, name: "Bread & Buns", description: "Fresh artisan bread and soft buns baked daily." },
  { image: puffsImg, name: "Puffs & Snacks", description: "Golden crispy puffs and savory snacks for tea time." },
  { image: cookiesImg, name: "Cookies & Biscuits", description: "Homemade cookies in a variety of flavors." },
  { image: icecreamImg, name: "Ice Cream", description: "Refreshing ice cream in delicious flavors." },
];

const ProductsSection = () => (
  <section id="products" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
        Our Products
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Freshly prepared with love every day
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
