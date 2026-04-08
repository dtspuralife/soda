'use client'

import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'

type HeaderProps = {
  onCartClick: () => void
}

export function Header({ onCartClick }: HeaderProps) {
  const itemCount = useCartStore((state) => state.getItemCount())

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-xl">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="w-12" />
        <div className="flex flex-col items-center">
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-accent shadow-lg">
            <Image
              src="/images/logo.jpg"
              alt="Soda San Antonio"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h1 className="mt-1 text-lg font-bold tracking-tight text-primary-foreground">
            Soda San Antonio
          </h1>
          <p className="text-xs text-primary-foreground/80">San Antonio de Belen</p>
        </div>
        <button
          onClick={onCartClick}
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
          aria-label={`Ver carrito con ${itemCount} articulos`}
        >
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-card text-xs font-bold text-primary shadow-md">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
