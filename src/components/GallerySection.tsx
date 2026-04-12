import shopImg from "@/assets/gallery-shop.jpg";
import bakingImg from "@/assets/gallery-baking.jpg";
import cupcakesImg from "@/assets/gallery-cupcakes.jpg";
import cakesImg from "@/assets/product-cakes.jpg";
import weddingImg from "@/assets/special-wedding.jpg";
import breadImg from "@/assets/product-bread.jpg";

const images = [
  { src: shopImg, alt: "Our bakery shop" },
  { src: bakingImg, alt: "Baking in progress" },
  { src: cupcakesImg, alt: "Cupcakes" },
  { src: cakesImg, alt: "Birthday cake" },
  { src: weddingImg, alt: "Wedding cake" },
  { src: breadImg, alt: "Fresh bread" },
];

const GallerySection = () => (
  <section id="gallery" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-4">
        Gallery
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        A peek inside our bakery
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img.alt} className="group overflow-hidden rounded-xl">
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={640}
              height={640}
              className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
