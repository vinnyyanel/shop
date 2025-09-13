// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import { Toaster } from 'sonner'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { InitAuth } from '@/components/auth/init-auth'
import './globals.css' // ← IMPORTANT !

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'MonShop - Votre boutique en ligne moderne',
  description: 'Découvrez notre sélection de produits de qualité à prix abordables. Livraison gratuite dès 50€.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <InitAuth />
            <div className="min-h-screen flex flex-col bg-orange-200">
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster 
              richColors 
              position="top-right"
              closeButton
              duration={4000}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}