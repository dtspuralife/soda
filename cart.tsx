'use client'

import { useState } from 'react'
import { CheckCircle, ChefHat, Leaf, Zap } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { Header } from '@/components/header'
import { CategoryTabs } from '@/components/category-tabs'
import { CombosSection } from '@/components/combos-section'
import { MenuSection } from '@/components/menu-section'
import { Cart } from '@/components/cart'
import { Checkout } from '@/components/checkout'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice } from '@/lib/menu-data'

type AppView = 'menu' | 'cart' | 'checkout' | 'success'

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('combos')
  const [currentView, setCurrentView] = useState<AppView>('menu')
  const { getTotal, getItemCount } = useCartStore()

  const total = getTotal()
  const itemCount = getItemCount()

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Highlight Banner */}
      <div className="bg-gradient-to-r from-primary via-primary to-accent px-4 py-2.5 text-center">
        <p className="text-sm font-semibold text-primary-foreground">
          Pedidos rapidos por WhatsApp – Listo en minutos
        </p>
      </div>
      
      <Header onCartClick={() => setCurrentView('cart')} />

      {/* Features Strip */}
      <div className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <ChefHat className="h-4 w-4 text-primary" />
            </div>
            <span className="font-medium">Comida casera</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/30">
              <Leaf className="h-4 w-4 text-accent-foreground" />
            </div>
            <span className="font-medium">Fresco todos los dias</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15">
              <Zap className="h-4 w-4 text-[#25D366]" />
            </div>
            <span className="font-medium">Servicio rapido</span>
          </div>
        </div>
      </div>

      <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      
      {/* Combos Section - Always visible at top */}
      <div className="pt-6">
        <CombosSection />
      </div>

      <main className="px-4 py-4">
        <MenuSection activeCategory={activeCategory} />
      </main>

      {/* Floating WhatsApp Order Button - Always Visible */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 pb-6">
        <button
          onClick={() => setCurrentView(itemCount > 0 ? 'cart' : 'menu')}
          className="flex w-full items-center justify-center gap-4 rounded-2xl bg-[#25D366] px-8 py-6 text-white shadow-[0_10px_40px_rgba(37,211,102,0.5)] transition-all hover:bg-[#22c55e] hover:shadow-[0_12px_50px_rgba(37,211,102,0.6)] active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-8 w-8" />
          <span className="text-xl font-bold tracking-wide">Enviar pedido por WhatsApp</span>
          {itemCount > 0 && (
            <span className="ml-1 flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2.5 text-base font-bold text-[#25D366]">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Cart Modal */}
      <Cart
        isOpen={currentView === 'cart'}
        onClose={() => setCurrentView('menu')}
        onCheckout={() => setCurrentView('checkout')}
      />

      {/* Checkout Modal */}
      <Checkout
        isOpen={currentView === 'checkout'}
        onClose={() => setCurrentView('cart')}
        onSuccess={() => setCurrentView('success')}
      />

      {/* Success Modal */}
      {currentView === 'success' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary p-8 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent shadow-xl">
            <CheckCircle className="h-12 w-12 text-accent-foreground" />
          </div>
          <h2 className="mb-3 text-3xl font-bold text-primary-foreground">Pedido enviado</h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Tu pedido ha sido enviado por WhatsApp. Te contactaremos pronto para confirmar.
          </p>
          <button
            onClick={() => setCurrentView('menu')}
            className="rounded-2xl bg-accent px-10 py-5 text-lg font-bold text-accent-foreground shadow-xl transition-all hover:bg-accent/90 hover:shadow-2xl active:scale-[0.98]"
          >
            Volver al menu
          </button>
        </div>
      )}
    </div>
  )
}
