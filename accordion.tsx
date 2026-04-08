'use client'

import { menuItems, categories } from '@/lib/menu-data'
import { MenuItemCard } from './menu-item'

type MenuSectionProps = {
  activeCategory: string
}

export function MenuSection({ activeCategory }: MenuSectionProps) {
  const filteredItems = menuItems.filter((item) => item.category === activeCategory)
  const category = categories.find((c) => c.id === activeCategory)

  return (
    <section>
      <h2 className="mb-5 flex items-center gap-3 text-xl font-bold text-foreground">
        <span className="text-2xl">{category?.icon}</span>
        <span>{category?.name}</span>
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
