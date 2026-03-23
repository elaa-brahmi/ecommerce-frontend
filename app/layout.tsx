import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'TechStore - Electronics & Accessories',
  description: 'Shop quality electronics and accessories at great prices',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground flex flex-col min-h-screen">
        <StoreProvider>
          <Header />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  )
}
