'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface Product {
  id: string
  name: string
  category: string
  price: number
  rating: number
  image: string
  description: string
}

export interface CartItem {
  productId: string
  quantity: number
}

interface StoreContextType {
  products: Product[]
  cart: CartItem[]
  favorites: string[]
  wallet: number
  addToCart: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  toggleFavorite: (productId: string) => void
  isFavorite: (productId: string) => boolean
  clearCart: () => void
  addToWallet: (amount: number) => void
  deductFromWallet: (amount: number) => boolean
  getCartTotal: () => number
  getCartCount: () => number
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 129.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
  },
  {
    id: '2',
    name: 'Smartwatch',
    category: 'Electronics',
    price: 299.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    description: 'Advanced fitness tracking and health monitoring smartwatch',
  },
  {
    id: '3',
    name: 'USB-C Cable',
    category: 'Accessories',
    price: 19.99,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
    description: 'Fast charging USB-C cable with reinforced connector',
  },
  {
    id: '4',
    name: 'Portable Charger',
    category: 'Electronics',
    price: 49.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1609042231521-b11f7a2d4a4b?w=500&h=500&fit=crop',
    description: 'High-capacity 20000mAh portable power bank with dual USB ports',
  },
  {
    id: '5',
    name: 'Phone Stand',
    category: 'Accessories',
    price: 24.99,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    description: 'Adjustable aluminum phone stand for all devices',
  },
  {
    id: '6',
    name: 'Wireless Charger',
    category: 'Accessories',
    price: 39.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1591290619762-28d43f15e715?w=500&h=500&fit=crop',
    description: 'Fast 15W wireless charging pad for Qi-enabled devices',
  },
  {
    id: '7',
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 59.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    description: 'Ergonomic laptop stand with adjustable height and angle',
  },
  {
    id: '8',
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 149.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1587829191301-4c2f5fbf0a0f?w=500&h=500&fit=crop',
    description: 'RGB mechanical keyboard with tactile switches and programmable keys',
  },
  {
    id: '9',
    name: 'Webcam',
    category: 'Electronics',
    price: 89.99,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop',
    description: '1080p HD webcam with built-in microphone and auto-focus',
  },
  {
    id: '10',
    name: 'HDMI Cable',
    category: 'Accessories',
    price: 14.99,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
    description: '2.1 HDMI cable with support for 4K@60Hz video',
  },
  {
    id: '11',
    name: 'Mouse Pad',
    category: 'Accessories',
    price: 29.99,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    description: 'Extra-large mouse pad with non-slip base and comfortable wrist rest',
  },
  {
    id: '12',
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 79.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500&h=500&fit=crop',
    description: 'Waterproof Bluetooth speaker with 12-hour battery and rich bass',
  },
]

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([
    { productId: '1', quantity: 1 },
    { productId: '3', quantity: 2 },
    { productId: '7', quantity: 1 },
  ])
  const [favorites, setFavorites] = useState<string[]>(['2', '5', '8', '11'])
  const [wallet, setWallet] = useState(500)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    const savedFavorites = localStorage.getItem('favorites')
    const savedWallet = localStorage.getItem('wallet')

    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites))
    if (savedWallet) setWallet(JSON.parse(savedWallet))
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('cart', JSON.stringify(cart))
    }
  }, [cart, isHydrated])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('favorites', JSON.stringify(favorites))
    }
  }, [favorites, isHydrated])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('wallet', JSON.stringify(wallet))
    }
  }, [wallet, isHydrated])

  const addToCart = (productId: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId)
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { productId, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId))
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      )
    }
  }

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }

  const isFavorite = (productId: string) => favorites.includes(productId)

  const clearCart = () => setCart([])

  const addToWallet = (amount: number) => {
    setWallet((prev) => prev + amount)
  }

  const deductFromWallet = (amount: number) => {
    if (wallet >= amount) {
      setWallet((prev) => prev - amount)
      return true
    }
    return false
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === item.productId)
      return total + (product?.price || 0) * item.quantity
    }, 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  return (
    <StoreContext.Provider
      value={{
        products: MOCK_PRODUCTS,
        cart,
        favorites,
        wallet,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleFavorite,
        isFavorite,
        clearCart,
        addToWallet,
        deductFromWallet,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
