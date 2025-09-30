import ProductCard from "./ProductCard";
import saree1 from "@/assets/saree-1.jpg";
import saree2 from "@/assets/saree-2.jpg";
import saree3 from "@/assets/saree-3.jpg";
import saree4 from "@/assets/saree-4.jpg";

const FeaturedProducts = () => {
  const products = [
    {
      id: "featured-1",
      image: saree1,
      name: "Royal Red Silk Saree",
      price: "24,999",
      originalPrice: "29,999",
      isNew: true
    },
    {
      id: "featured-2",
      image: saree2,
      name: "Sapphire Blue Elegance",
      price: "32,999",
      originalPrice: "39,999",
      isNew: false
    },
    {
      id: "featured-3",
      image: saree3,
      name: "Golden Heritage Collection",
      price: "45,999",
      originalPrice: "52,999",
      isNew: true
    },
    {
      id: "featured-4",
      image: saree4,
      name: "Regal Purple Majesty",
      price: "38,999",
      originalPrice: "45,999",
      isNew: false
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Featured
            <span className="premium-gradient bg-clip-text text-transparent"> Collections</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked premium sarees that embody elegance, craftsmanship, and timeless beauty
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button className="premium-button text-lg px-10 py-4 mr-4">
            View All Collections
          </button>
          <button className="bg-secondary text-secondary-foreground border border-secondary px-10 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-secondary/80 hover:scale-105">
            Customize Your Saree
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;