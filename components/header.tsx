'use client'

import { useStore } from '@/lib/store-context'
import { ShoppingCart, Heart, Menu, X, Wallet } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const { getCartCount, favorites, wallet } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = getCartCount()
  const favCount = favorites.length

  const navLinks = [
    { href: '/', label: 'Shop' },
    { href: '/wishlist', label: 'Wishlist' },
    { href: '/cart', label: 'Cart' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-primary">
            TechStore
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Wallet */}
            <Link
              href="/wallet"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded bg-muted hover:bg-muted/80 transition-colors"
              title="Wallet Balance"
            >
              <Wallet size={18} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">
                ${wallet.toFixed(2)}
              </span>
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="hidden sm:relative p-2 hover:bg-muted rounded transition-colors"
              title="Wishlist"
            >
              <Heart size={20} className="text-muted-foreground hover:text-primary transition-colors" />
              {favCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {favCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="hidden sm:relative p-2 hover:bg-muted rounded transition-colors"
              title="Shopping Cart"
            >
              <ShoppingCart size={20} className="text-muted-foreground hover:text-primary transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X size={20} className="text-foreground" />
              ) : (
                <Menu size={20} className="text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/wallet"
              className="flex items-center gap-2 px-3 py-2 rounded bg-muted hover:bg-muted/80 transition-colors mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Wallet size={18} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">
                ${wallet.toFixed(2)}
              </span>
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
