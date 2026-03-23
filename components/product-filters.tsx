'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface ProductFiltersProps {
  categories: string[]
  selectedCategory: string | null
  priceRange: [number, number]
  ratingFilter: number
  onCategoryChange: (category: string | null) => void
  onPriceChange: (range: [number, number]) => void
  onRatingChange: (rating: number) => void
}

export function ProductFilters({
  categories,
  selectedCategory,
  priceRange,
  ratingFilter,
  onCategoryChange,
  onPriceChange,
  onRatingChange,
}: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    rating: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between text-sm font-semibold text-foreground hover:text-primary transition-colors"
        >
          Category
          <ChevronDown
            size={18}
            className={`transform transition-transform ${
              expandedSections.category ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.category && (
          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === null}
                onChange={() => onCategoryChange(null)}
                className="w-4 h-4 cursor-pointer accent-primary"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                All Products
              </span>
            </label>
            {categories.map((category) => (
              <label key={category} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                  className="w-4 h-4 cursor-pointer accent-primary"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {category}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-sm font-semibold text-foreground hover:text-primary transition-colors"
        >
          Price Range
          <ChevronDown
            size={18}
            className={`transform transition-transform ${
              expandedSections.price ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.price && (
          <div className="mt-4 space-y-4">
            <div className="flex gap-3 w-full">
              <input
                type="number"
                placeholder="Min"
                value={priceRange[0]}
                onChange={(e) =>
                  onPriceChange([Number(e.target.value), priceRange[1]])
                }
                className="w-1/2 px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="number"
                placeholder="Max"
                value={priceRange[1]}
                onChange={(e) =>
                  onPriceChange([priceRange[0], Number(e.target.value)])
                }
                className="w-1/2 px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              ${priceRange[0]} - ${priceRange[1]}
            </div>
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className="pb-4">
        <button
          onClick={() => toggleSection('rating')}
          className="w-full flex items-center justify-between text-sm font-semibold text-foreground hover:text-primary transition-colors"
        >
          Minimum Rating
          <ChevronDown
            size={18}
            className={`transform transition-transform ${
              expandedSections.rating ? '' : '-rotate-90'
            }`}
          />
        </button>
        {expandedSections.rating && (
          <div className="mt-4 space-y-3">
            {[0, 1, 2, 3, 4, 5].map((rating) => (
              <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  checked={ratingFilter === rating}
                  onChange={() => onRatingChange(rating)}
                  className="w-4 h-4 cursor-pointer accent-primary"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {rating === 0 ? 'All Ratings' : `${rating}+ Stars`}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
