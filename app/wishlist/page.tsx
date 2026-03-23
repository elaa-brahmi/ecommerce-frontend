'use client'

import { useStore, Product } from '@/lib/store-context'
import { Heart, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'

export default function WishlistPage() {
  const { products, favorites, toggleFavorite, addToCart } = useStore()
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const favoriteProducts = useMemo(() => {
    return products.filter((p) => favorites.includes(p.id))
  }, [products, favorites])

  const getQuantity = (id: string) => quantities[id] || 1

  const setQuantity = (id: string, qty: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, qty),
    }))
  }

  const handleAddToCart = (productId: string) => {
    addToCart(productId, getQuantity(productId))
    setQuantities((prev) => ({
      ...prev,
      [productId]: 1,
    }))
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Wishlist</h1>

        {favoriteProducts.length === 0 ? (
          <div className="text-center py-12">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-muted-foreground text-lg mb-4">
              Your wishlist is empty
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div>
            <div className="text-sm text-muted-foreground mb-6">
              {favoriteProducts.length} item
              {favoriteProducts.length !== 1 ? 's' : ''} in wishlist
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48 bg-muted">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <Heart
                        size={20}
                        className="fill-red-500 text-red-500"
                      />
                    </button>
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {product.category}
                      </p>
                      <h3 className="font-medium text-sm text-foreground mt-1">
                        {product.name}
                      </h3>
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-foreground">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ⭐ {product.rating}
                      </span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <div className="flex items-center border border-border rounded">
                        <button
                          onClick={() =>
                            setQuantity(product.id, getQuantity(product.id) - 1)
                          }
                          className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          −
                        </button>
                        <span className="px-2 text-sm font-medium">
                          {getQuantity(product.id)}
                        </span>
                        <button
                          onClick={() =>
                            setQuantity(product.id, getQuantity(product.id) + 1)
                          }
                          className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product.id)}
                        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
