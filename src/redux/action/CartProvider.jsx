import { createContext, useContext } from "react";

// // For Delete Item to Cart
export const delCart = (product) =>{
    return {
        type:"DELITEM",
        payload:product
    }
}

const CartContext = createContext()

export const addCart = (product) => {
  return {
    type: "ADDITEM",
    payload: product
  }
}

const CartProvider = ({ children }) => {

  return (
    <CartContext.Provider value={{ addCart}}>
      {children}
    </CartContext.Provider>
  );
};
export const useCart = () => useContext(CartContext);
export { CartProvider };