'use client'

import Image from 'next/image'
import { Plus, Minus } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice, type MenuItem } from '@/lib/menu-data'

type MenuItemCardProps = {
  item: MenuItem
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { items, addItem, removeItem } = useCartStore()
  const cartItem = items.find((i) => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-lg border border-border transition-all hover:shadow-xl">
      {item.image && (
        <div className="relative h-40 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {item.popular && (
            <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-md">
              Mas vendido
            </div>
          )}
          {quantity > 0 && (
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg">
              {quantity}
            </div>
          )}
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-card-foreground leading-tight">{item.name}</h3>
            {item.description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{item.description}</p>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-primary">{formatPrice(item.price)}</p>
          <div className="flex items-center gap-2">
            {quantity > 0 && (
              <button
                onClick={() => removeItem(item.id)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-md transition-all hover:bg-secondary/80 hover:scale-105 active:scale-95"
                aria-label={`Quitar ${item.name}`}
              >
                <Minus className="h-5 w-5" />
              </button>
            )}
            <button
              onClick={() => addItem(item)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
              aria-label={`Agregar ${item.name}`}
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
