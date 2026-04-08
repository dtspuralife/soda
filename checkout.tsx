'use client'

import Image from 'next/image'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice } from '@/lib/menu-data'

type CartProps = {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
}

export function Cart({ isOpen, onClose, onCheckout }: CartProps) {
  const { items, addItem, removeItem, clearCart, getTotal } = useCartStore()
  const total = getTotal()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <header className="flex items-center justify-between border-b border-border bg-primary px-4 py-4 shadow-lg">
        <h2 className="text-xl font-bold text-primary-foreground">Tu Pedido</h2>
        <button
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground transition-all hover:bg-primary-foreground/30 active:scale-95"
          aria-label="Cerrar carrito"
        >
          <X className="h-5 w-5" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-xl font-bold text-foreground">Tu carrito esta vacio</p>
            <p className="mt-2 text-muted-foreground">Agrega platos deliciosos del menu</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl bg-card p-4 border border-border shadow-md"
              >
                {item.image && (
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-card-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(item.price)} c/u
                  </p>
                  <p className="mt-1 text-lg font-bold text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-sm transition-all hover:bg-secondary/80 active:scale-95"
                    aria-label={`Quitar uno de ${item.name}`}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-lg font-bold text-foreground">{item.quantity}</span>
                  <button
                    onClick={() => addItem(item)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-95"
                    aria-label={`Agregar otro de ${item.name}`}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={clearCart}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl py-4 text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="h-5 w-5" />
              <span className="font-semibold">Vaciar carrito</span>
            </button>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="border-t border-border bg-card p-4 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-lg font-semibold text-foreground">Total</span>
            <span className="text-3xl font-bold text-primary">{formatPrice(total)}</span>
          </div>
          <button
            onClick={onCheckout}
            className="w-full rounded-2xl bg-primary py-5 text-lg font-bold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl active:scale-[0.98]"
          >
            Continuar con el pedido
          </button>
        </div>
      )}
    </div>
  )
}
