'use client'

import { useStore, Product } from '@/lib/store-context'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite } = useStore()
  const [quantity, setQuantity] = useState(1)
  const favorite = isFavorite(product.id)

  const handleAddToCart = () => {
    addToCart(product.id, quantity)
    setQuantity(1)
  }

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="relative h-48 bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="eager"
          priority
        />
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            size={20}
            className={favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {product.category}
          </p>
          <h3 className="font-medium text-sm text-foreground mt-1 line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">
            {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="flex gap-2">
          <div className="flex items-center border border-border rounded">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              −
            </button>
            <span className="px-2 text-sm font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
