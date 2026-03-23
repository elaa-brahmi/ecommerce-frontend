'use client'

import { useStore } from '@/lib/store-context'
import { Wallet, Plus, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const PRESET_AMOUNTS = [50, 100, 250, 500]

export default function WalletPage() {
  const { wallet, addToWallet } = useStore()
  const [customAmount, setCustomAmount] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleAddFunds = (amount: number) => {
    addToWallet(amount)
    setCustomAmount('')
    setSuccessMessage(`Successfully added $${amount.toFixed(2)} to your wallet`)
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleCustomAmount = () => {
    const amount = parseFloat(customAmount)
    if (amount > 0) {
      handleAddFunds(amount)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Wallet</h1>

        {/* Current Balance Card */}
        <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Wallet size={24} />
            <h2 className="text-lg font-semibold">Current Balance</h2>
          </div>
          <div className="text-5xl font-bold mb-2">${wallet.toFixed(2)}</div>
          <p className="text-primary-foreground/80">
            Use your wallet to pay for purchases
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded p-4 mb-6">
            <p className="text-sm text-green-600">{successMessage}</p>
          </div>
        )}

        {/* Add Funds Section */}
        <div className="bg-card rounded-lg border border-border p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Add Funds to Wallet
          </h2>

          {/* Quick Amount Buttons */}
          <div className="mb-6">
            <label className="text-sm font-medium text-muted-foreground block mb-3">
              Quick Add
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleAddFunds(amount)}
                  className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-border rounded hover:border-primary hover:bg-primary/5 transition-all text-foreground font-medium"
                >
                  <Plus size={18} />
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="border-t border-border pt-6">
            <label className="text-sm font-medium text-muted-foreground block mb-3">
              Custom Amount
            </label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground">
                  $
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                onClick={handleCustomAmount}
                disabled={!customAmount || parseFloat(customAmount) <= 0}
                className="px-6 py-2 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Funds
              </button>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">How It Works</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Add funds to your wallet</li>
              <li>• Use wallet to pay for purchases</li>
              <li>• Track your spending</li>
              <li>• Secure and instant transactions</li>
            </ul>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <Wallet size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">Benefits</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Fast checkout process</li>
              <li>• No credit card needed</li>
              <li>• Flexible payment amounts</li>
              <li>• Always available balance</li>
            </ul>
          </div>
        </div>

        {/* Shop Button */}
        <Link
          href="/"
          className="block text-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Start Shopping with Your Wallet
        </Link>
      </div>
    </main>
  )
}
