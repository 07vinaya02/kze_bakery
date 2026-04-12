interface ProductCardProps {
  image: string;
  name: string;
  description: string;
}

const ProductCard = ({ image, name, description }: ProductCardProps) => (
  <div className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
    <div className="overflow-hidden aspect-square">
      <img
        src={image}
        alt={name}
        loading="lazy"
        width={640}
        height={640}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    <div className="p-5">
      <h3 className="font-display text-lg font-semibold text-card-foreground mb-1">{name}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  </div>
);

export default ProductCard;
