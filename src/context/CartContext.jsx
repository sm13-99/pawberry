
import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState({})

  // ADD PRODUCT TO CART
  const addToCart = (productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }))
  }

  // REMOVE PRODUCT FROM CART
  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const updated = { ...prev }

      if (updated[productId] <= 1) {
        delete updated[productId]
      } else {
        updated[productId] -= 1
      }

      return updated
    })
  }

  // CLEAR ENTIRE CART
  const clearCart = () => {
    setCartItems({})
  }

  // TOTAL CART QUANTITY
  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
