import { createContext, useContext, useEffect, useMemo, useState } from "react";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("shopnest-cart") || "[]"));
  useEffect(() => localStorage.setItem("shopnest-cart", JSON.stringify(cart)), [cart]);
  const addToCart = product => setCart(current => {
    const found = current.find(item => item.id === product.id);
    return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }];
  });
  const changeQuantity = (id, amount) => setCart(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0));
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id));
  const value = useMemo(() => ({ cart, addToCart, changeQuantity, removeFromCart, count: cart.reduce((sum,item)=>sum+item.quantity,0), total: cart.reduce((sum,item)=>sum+item.price*item.quantity,0) }), [cart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
