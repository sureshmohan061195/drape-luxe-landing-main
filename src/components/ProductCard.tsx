import { ShoppingBag, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: string;
  originalPrice?: string;
  isNew?: boolean;
}

const ProductCard = ({ id, image, name, price, originalPrice, isNew = false }: ProductCardProps) => {
  const { state, dispatch } = useCart();
  
  const isFavorite = state.favorites.includes(id);
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({
      type: 'ADD_TO_CART',
      payload: { id, name, price, image }
    });
    toast({
      title: "Added to Cart",
      description: `${name} has been added to your cart.`,
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({
      type: 'TOGGLE_FAVORITE',
      payload: id
    });
    toast({
      title: isFavorite ? "Removed from Favorites" : "Added to Favorites",
      description: `${name} has been ${isFavorite ? 'removed from' : 'added to'} your favorites.`,
    });
  };

  return (
    <div className="luxury-card group cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay with Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-3">
            <button 
              onClick={handleToggleFavorite}
              className={`p-3 rounded-full transition-colors ${
                isFavorite 
                  ? 'bg-luxury text-white' 
                  : 'bg-white/90 hover:bg-white text-burgundy'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button 
              onClick={handleAddToCart}
              className="p-3 bg-white/90 rounded-full hover:bg-white transition-colors"
            >
              <ShoppingBag className="h-5 w-5 text-burgundy" />
            </button>
          </div>
        </div>

        {/* New Badge */}
        {isNew && (
          <div className="absolute top-3 left-3 bg-luxury text-white px-3 py-1 rounded-full text-sm font-medium">
            New
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="space-y-2">
        <h3 className="font-playfair text-lg font-semibold text-foreground group-hover:text-luxury transition-colors">
          {name}
        </h3>
        
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-luxury">₹{price}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">₹{originalPrice}</span>
          )}
        </div>
        
        <button 
          onClick={handleAddToCart}
          className="w-full premium-button mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;