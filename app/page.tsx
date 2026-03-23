'use client'

import { useState, useMemo } from 'react'
import { useStore } from '@/lib/store-context'
import { ProductCard } from '@/components/product-card'
import { ProductFilters } from '@/components/product-filters'
import { SlidersHorizontal, X } from 'lucide-react'

export default function Home() {
  const { products } = useStore()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])
  const [ratingFilter, setRatingFilter] = useState(0)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)))
  }, [products])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedCategory && product.category !== selectedCategory) return false
      if (product.price < priceRange[0] || product.price > priceRange[1])
        return false
      if (product.rating < ratingFilter) return false
      return true
    })
  }, [products, selectedCategory, priceRange, ratingFilter])

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Shop Electronics
          </h1>
          <p className="text-muted-foreground">
            Discover our curated collection of quality products
          </p>
        </div>

        <div className="flex gap-6">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-foreground mb-6">
                Filters
              </h2>
              <ProductFilters
                categories={categories}
                selectedCategory={selectedCategory}
                priceRange={priceRange}
                ratingFilter={ratingFilter}
                onCategoryChange={setSelectedCategory}
                onPriceChange={setPriceRange}
                onRatingChange={setRatingFilter}
              />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden mb-6 flex items-center gap-2 px-4 py-2 rounded border border-border hover:bg-muted transition-colors text-foreground"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>

            {/* Mobile Filters Modal */}
            {mobileFiltersOpen && (
              <div className="lg:hidden fixed inset-0 z-50 bg-black/50">
                <div className="fixed bottom-0 left-0 right-0 bg-background rounded-t-lg max-h-[80vh] overflow-y-auto">
                  <div className="sticky top-0 flex items-center justify-between p-4 border-b border-border bg-background">
                    <h2 className="text-lg font-semibold text-foreground">
                      Filters
                    </h2>
                    <button
                      onClick={() => setMobileFiltersOpen(false)}
                      className="p-2 hover:bg-muted rounded"
                    >
                      <X size={20} className="text-foreground" />
                    </button>
                  </div>
                  <div className="p-4">
                    <ProductFilters
                      categories={categories}
                      selectedCategory={selectedCategory}
                      priceRange={priceRange}
                      ratingFilter={ratingFilter}
                      onCategoryChange={setSelectedCategory}
                      onPriceChange={setPriceRange}
                      onRatingChange={setRatingFilter}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="mb-6 text-sm text-muted-foreground">
              Showing {filteredProducts.length} product
              {filteredProducts.length !== 1 ? 's' : ''}
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No products found. Try adjusting your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
