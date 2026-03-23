'use client'

import { useStore, Product } from '@/lib/store-context'
import { Trash2, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function CartPage() {
  const { cart, products, removeFromCart, updateCartQuantity, getCartTotal, wallet, deductFromWallet, clearCart } = useStore()
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [error, setError] = useState('')

  const cartItems = cart.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId),
  })).filter((item) => item.product) as Array<{ productId: string; quantity: number; product: Product }>

  const total = getCartTotal()

  const handleCheckout = () => {
    if (deductFromWallet(total)) {
      setError('')
      setCheckoutStep('success')
      clearCart()
    } else {
      setError(`Insufficient balance. You need $${(total - wallet).toFixed(2)} more.`)
    }
  }

  if (checkoutStep === 'success') {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-muted-foreground mb-8">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (checkoutStep === 'checkout') {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => setCheckoutStep('cart')}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </button>

          <div className="bg-card rounded-lg border border-border p-8">
            <h1 className="text-2xl font-bold text-foreground mb-8">
              Order Summary
            </h1>

            {/* Items Summary */}
            <div className="border-b border-border pb-6 mb-6">
              <h2 className="font-semibold text-foreground mb-4">Items</h2>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <div>
                      <p className="text-foreground font-medium">{item.product.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-foreground font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="mb-8">
              <div className="flex justify-between items-center text-lg font-bold text-foreground">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Wallet Balance: ${wallet.toFixed(2)}
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Payment Method */}
            <div className="mb-8 pb-6 border-b border-border">
              <h2 className="font-semibold text-foreground mb-4">Payment Method</h2>
              <div className="flex items-center gap-3 p-4 rounded border border-primary bg-primary/5">
                <input
                  type="radio"
                  id="wallet-pay"
                  defaultChecked
                  className="accent-primary"
                />
                <label htmlFor="wallet-pay" className="text-foreground font-medium cursor-pointer">
                  Pay with Wallet
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setCheckoutStep('cart')}
                className="flex-1 px-6 py-3 border border-border text-foreground rounded font-medium hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckout}
                disabled={!cartItems.length}
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Complete Purchase
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">Your cart is empty</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="bg-card rounded-lg border border-border p-4 flex gap-4"
                >
                  <div className="relative w-24 h-24 flex-shrink-0 rounded bg-muted overflow-hidden">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        ${item.product.price.toFixed(2)} each
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border rounded">
                        <button
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity - 1)
                          }
                          className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          −
                        </button>
                        <span className="px-2 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity + 1)
                          }
                          className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <p className="font-semibold text-foreground">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 hover:bg-destructive/10 rounded transition-colors text-destructive"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center text-lg font-bold text-foreground">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-muted rounded p-4 mb-6">
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-1">
                    Wallet Balance
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    ${wallet.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors"
                >
                  Proceed to Checkout
                </button>

                <Link
                  href="/"
                  className="block text-center mt-4 text-primary hover:text-primary/80 text-sm font-medium transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
