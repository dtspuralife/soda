'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice, orderTypes } from '@/lib/menu-data'
import { cn } from '@/lib/utils'

type CheckoutProps = {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

type CustomerInfo = {
  nombre: string
  telefono: string
  direccion: string
  notas: string
  tipoOrden: string
}

export function Checkout({ isOpen, onClose, onSuccess }: CheckoutProps) {
  const { items, getTotal, clearCart } = useCartStore()
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    nombre: '',
    telefono: '',
    direccion: '',
    notas: '',
    tipoOrden: 'recoger',
  })

  const total = getTotal()
  const selectedOrderType = orderTypes.find((t) => t.id === customerInfo.tipoOrden)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const orderDetails = items
      .map((item) => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
      .join('\n')

    const message = `🍽️ *NUEVO PEDIDO - Soda San Antonio*

👤 *Cliente:* ${customerInfo.nombre}
📞 *Teléfono:* ${customerInfo.telefono}
📍 *Dirección:* ${customerInfo.direccion || 'No aplica'}
🏷️ *Tipo:* ${selectedOrderType?.name}

📝 *Pedido:*
${orderDetails}

💰 *Total: ${formatPrice(total)}*

📌 *Notas:* ${customerInfo.notas || 'Sin notas adicionales'}`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/50683919110?text=${encodedMessage}`

    window.open(whatsappUrl, '_blank')
    clearCart()
    onSuccess()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <header className="flex items-center gap-4 border-b border-border bg-primary px-4 py-4 shadow-lg">
        <button
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground transition-all hover:bg-primary-foreground/30 active:scale-95"
          aria-label="Volver al carrito"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold text-primary-foreground">Finalizar Pedido</h2>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto">
        <div className="flex-1 px-4 py-6">
          {/* Order Type Selection */}
          <div className="mb-6">
            <label className="mb-3 block text-sm font-bold uppercase tracking-wide text-foreground">
              Tipo de pedido
            </label>
            <div className="grid grid-cols-3 gap-3">
              {orderTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setCustomerInfo({ ...customerInfo, tipoOrden: type.id })}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all',
                    customerInfo.tipoOrden === type.id
                      ? 'border-primary bg-primary/10 text-primary shadow-lg scale-[1.02]'
                      : 'border-border bg-card text-card-foreground hover:border-primary/50 hover:shadow-md'
                  )}
                >
                  <span className="text-3xl">{type.icon}</span>
                  <span className="text-sm font-semibold">{type.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Customer Name */}
          <div className="mb-5">
            <label htmlFor="nombre" className="mb-2 block text-sm font-bold uppercase tracking-wide text-foreground">
              Nombre *
            </label>
            <input
              id="nombre"
              type="text"
              required
              value={customerInfo.nombre}
              onChange={(e) => setCustomerInfo({ ...customerInfo, nombre: e.target.value })}
              placeholder="Tu nombre completo"
              className="w-full rounded-xl border-2 border-border bg-card px-4 py-4 text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Phone */}
          <div className="mb-5">
            <label htmlFor="telefono" className="mb-2 block text-sm font-bold uppercase tracking-wide text-foreground">
              Telefono *
            </label>
            <input
              id="telefono"
              type="tel"
              required
              value={customerInfo.telefono}
              onChange={(e) => setCustomerInfo({ ...customerInfo, telefono: e.target.value })}
              placeholder="8888-8888"
              className="w-full rounded-xl border-2 border-border bg-card px-4 py-4 text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Address - only show for delivery */}
          {customerInfo.tipoOrden === 'entrega' && (
            <div className="mb-5">
              <label htmlFor="direccion" className="mb-2 block text-sm font-bold uppercase tracking-wide text-foreground">
                Direccion de entrega *
              </label>
              <textarea
                id="direccion"
                required={customerInfo.tipoOrden === 'entrega'}
                value={customerInfo.direccion}
                onChange={(e) => setCustomerInfo({ ...customerInfo, direccion: e.target.value })}
                placeholder="Direccion completa para la entrega"
                rows={3}
                className="w-full resize-none rounded-xl border-2 border-border bg-card px-4 py-4 text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          )}

          {/* Notes */}
          <div className="mb-6">
            <label htmlFor="notas" className="mb-2 block text-sm font-bold uppercase tracking-wide text-foreground">
              Notas adicionales
            </label>
            <textarea
              id="notas"
              value={customerInfo.notas}
              onChange={(e) => setCustomerInfo({ ...customerInfo, notas: e.target.value })}
              placeholder="Instrucciones especiales, alergias, etc."
              rows={2}
              className="w-full resize-none rounded-xl border-2 border-border bg-card px-4 py-4 text-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl bg-secondary p-5 shadow-inner">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-secondary-foreground">Resumen del pedido</h3>
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  {item.image && (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="block font-medium text-secondary-foreground">{item.name}</span>
                    <span className="text-sm text-muted-foreground">x{item.quantity}</span>
                  </div>
                  <span className="font-bold text-secondary-foreground">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="mt-3 flex justify-between border-t border-border pt-4">
                <span className="text-lg font-bold text-secondary-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-card p-4 shadow-lg">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-5 text-lg font-bold text-white shadow-xl transition-all hover:bg-[#128C7E] hover:shadow-2xl active:scale-[0.98]"
          >
            <MessageCircle className="h-6 w-6" />
            <span>Enviar pedido por WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  )
}
