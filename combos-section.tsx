'use client'

import { categories } from '@/lib/menu-data'
import { cn } from '@/lib/utils'

type CategoryTabsProps = {
  activeCategory: string
  onCategoryChange: (categoryId: string) => void
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <nav className="sticky top-[108px] z-40 border-b border-border bg-card/95 backdrop-blur-sm shadow-sm">
      <div className="flex gap-2 overflow-x-auto px-4 py-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-md'
            )}
          >
            <span className="text-lg">{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
