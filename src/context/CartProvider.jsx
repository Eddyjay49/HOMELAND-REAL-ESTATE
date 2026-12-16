import { CartContext } from "./CartContext";
import { useState } from "react";

// the cart provider component
export function CartProvider({ children }) {
  // Store selected properties in the cart.
  const [cartItems, setCartItems] = useState([]);

  // add to cart function
  function addToCart(property) {
    setCartItems((previousItems) => {
      // check if a property is already in the cart
      if (previousItems.includes(property.id)) {
        return previousItems;
      }

      // Add the new property to the cart
      return [...previousItems, property.id];
    });
  }

  // remove from cart function
  function removeFromCart(propertyId) {
    setCartItems((previousItems) =>
      previousItems.filter((id) => id !== propertyId),
    );
  }

  // clear all properties from the cart
  function clearCart() {
    setCartItems([]);
  }
  return (
    <>
      {/* provide these values to all the components that will have access to them */}
      <CartContext.Provider
        value={{ cartItems, removeFromCart, clearCart, addToCart }}
      >
        {children}
      </CartContext.Provider>
    </>
  );
}
