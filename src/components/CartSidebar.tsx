import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const CartSidebar = () => {
  const { state, dispatch } = useCart();

  const totalAmount = state.items.reduce((total, item) => {
    return total + (parseFloat(item.price.replace(/,/g, '')) * item.quantity);
  }, 0);

  const totalItems = state.items.reduce((total, item) => total + item.quantity, 0);

  if (!state.isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => dispatch({ type: 'TOGGLE_CART', payload: false })}
      />
      
      {/* Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-muted p-6">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-6 w-6 text-luxury" />
              <h2 className="text-xl font-playfair font-semibold">Shopping Cart</h2>
              {totalItems > 0 && (
                <span className="bg-luxury text-white text-sm px-2 py-1 rounded-full">
                  {totalItems}
                </span>
              )}
            </div>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_CART', payload: false })}
              className="text-foreground hover:text-luxury transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {state.items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-2">Add some beautiful sarees to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-card rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{item.name}</h3>
                      <p className="text-luxury font-semibold">₹{item.price}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_QUANTITY',
                            payload: { id: item.id, quantity: item.quantity - 1 }
                          })}
                          className="p-1 bg-muted rounded-full hover:bg-luxury hover:text-white transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 py-1 bg-muted rounded text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_QUANTITY',
                            payload: { id: item.id, quantity: item.quantity + 1 }
                          })}
                          className="p-1 bg-muted rounded-full hover:bg-luxury hover:text-white transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                      className="text-destructive hover:text-destructive/80 transition-colors p-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {state.items.length > 0 && (
            <div className="border-t border-muted p-6 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span className="text-luxury">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <button className="w-full premium-button text-lg py-4">
                Proceed to Checkout
              </button>
              <button 
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
                className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-medium transition-all duration-300 hover:bg-secondary/80"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;