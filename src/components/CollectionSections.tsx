import ProductCard from "./ProductCard";
import saree1 from "@/assets/saree-1.jpg";
import saree2 from "@/assets/saree-2.jpg";
import saree3 from "@/assets/saree-3.jpg";
import saree4 from "@/assets/saree-4.jpg";
import sareeWide1 from "@/assets/saree-wide-1.jpg";
import sareeWide2 from "@/assets/saree-wide-2.jpg";
import sareeWide3 from "@/assets/saree-wide-3.jpg";
import sareeWide4 from "@/assets/saree-wide-4.jpg";

// Wedding Collection
export const WeddingCollection = () => {
  const products = [
    {
      id: "wedding-1",
      image: saree1,
      name: "Royal Bridal Red Saree",
      price: "89,999",
      originalPrice: "99,999",
      isNew: true
    },
    {
      id: "wedding-2",
      image: saree2,
      name: "Sapphire Wedding Collection",
      price: "75,999",
      originalPrice: "85,999",
      isNew: false
    },
    {
      id: "wedding-3",
      image: saree3,
      name: "Golden Bride Heritage",
      price: "95,999",
      originalPrice: "105,999",
      isNew: true
    },
    {
      id: "wedding-4",
      image: saree4,
      name: "Regal Purple Wedding",
      price: "82,999",
      originalPrice: "92,999",
      isNew: false
    }
  ];

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Wedding
            <span className="premium-gradient bg-clip-text text-transparent"> Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrate your special day with our exquisite bridal saree collection
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Designer Collection  
export const DesignerCollection = () => {
  const products = [
    {
      id: "designer-1",
      image: sareeWide1,
      name: "Designer Signature Red",
      price: "125,999",
      originalPrice: "145,999",
      isNew: true
    },
    {
      id: "designer-2",
      image: sareeWide2,
      name: "Blue Couture Masterpiece",
      price: "135,999",
      originalPrice: "155,999",
      isNew: false
    },
    {
      id: "designer-3",
      image: sareeWide3,
      name: "Emerald Designer Elite",
      price: "145,999",
      originalPrice: "165,999",
      isNew: true
    },
    {
      id: "designer-4",
      image: sareeWide4,
      name: "Rose Gold Couture",
      price: "155,999",
      originalPrice: "175,999",
      isNew: false
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Designer
            <span className="premium-gradient bg-clip-text text-transparent"> Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exclusive designer sarees crafted by renowned Indian couturiers
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Casual Collection
export const CasualCollection = () => {
  const products = [
    {
      id: "casual-1", 
      image: saree3,
      name: "Everyday Elegance Green",
      price: "15,999",
      originalPrice: "19,999",
      isNew: false
    },
    {
      id: "casual-2",
      image: saree4,
      name: "Office Chic Purple",
      price: "18,999",
      originalPrice: "22,999",
      isNew: true
    },
    {
      id: "casual-3",
      image: saree1,
      name: "Casual Red Beauty",
      price: "16,999",
      originalPrice: "20,999",
      isNew: false
    },
    {
      id: "casual-4",
      image: saree2,
      name: "Daily Wear Blue Silk",
      price: "14,999",
      originalPrice: "18,999",
      isNew: true
    }
  ];

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Casual
            <span className="premium-gradient bg-clip-text text-transparent"> Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comfortable and stylish sarees perfect for everyday wear
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};