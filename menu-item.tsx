'use client'

import Image from 'next/image'
import { Flame, Plus, Minus } from 'lucide-react'
import { menuItems, formatPrice } from '@/lib/menu-data'
import { useCartStore } from '@/lib/cart-store'

export function CombosSection() {
  const { items, addItem, removeItem } = useCartStore()
  const combos = menuItems.filter((item) => item.category === 'combos')

  return (
    <div className="mx-4 mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-1 shadow-xl">
      <div className="rounded-xl bg-gradient-to-br from-primary/95 to-primary/90 p-4">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent shadow-lg">
            <Flame className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary-foreground">Combos Especiales</h2>
            <p className="text-sm text-primary-foreground/70">Ahorra con nuestras ofertas</p>
          </div>
        </div>

        {/* Combo Cards */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {combos.map((combo) => {
            const quantity = items.find((i) => i.id === combo.id)?.quantity || 0

            return (
              <div
                key={combo.id}
                className="flex min-w-[280px] flex-col overflow-hidden rounded-xl bg-card shadow-lg"
              >
                {/* Image */}
                {combo.image && (
                  <div className="relative h-32 w-full">
                    <Image
                      src={combo.image}
                      alt={combo.name}
                      fill
                      className="object-cover"
                      sizes="280px"
                    />
                    <div className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground shadow">
                      COMBO
                    </div>
                    {quantity > 0 && (
                      <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow">
                        {quantity}
                      </div>
                    )}
                  </div>
                )}

                {/* Content */}
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="mb-1 font-bold text-card-foreground">{combo.name}</h3>
                  <p className="mb-3 line-clamp-2 text-xs text-muted-foreground">{combo.description}</p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{formatPrice(combo.price)}</span>
                    
                    {quantity === 0 ? (
                      <button
                        onClick={() => addItem(combo)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary/90 active:scale-95"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeItem(combo.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow transition-all hover:bg-secondary/80 active:scale-95"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center font-bold text-card-foreground">{quantity}</span>
                        <button
                          onClick={() => addItem(combo)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow transition-all hover:bg-primary/90 active:scale-95"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
