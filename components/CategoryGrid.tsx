'use client';

import { useState } from 'react';
import { WatchlistItem, CategoryType, MediaType } from '@/types';
import Category from './Category';

interface CategoryGridProps {
  items: WatchlistItem[];
  onItemClick: (item: WatchlistItem) => void;
}

export default function CategoryGrid({ items, onItemClick }: CategoryGridProps) {
  const [filters, setFilters] = useState<Record<CategoryType, 'all' | MediaType>>({
    watching: 'all',
    planning: 'all',
    watched: 'all',
    dropped: 'all'
  });

  const getFilteredItems = (category: CategoryType) => {
    const categoryItems = items.filter(item => item.category === category);
    const filter = filters[category];
    if (filter === 'all') return categoryItems;
    return categoryItems.filter(item => item.type === filter);
  };

  const categories: { id: CategoryType; title: string }[] = [
    { id: 'watching', title: 'Currently Watching' },
    { id: 'planning', title: 'Planning to Watch' },
    { id: 'watched', title: 'Watched' },
    { id: 'dropped', title: 'Dropped' }
  ];

  return (
    <div className="grid grid-cols-2 gap-6">
      {categories.map((category) => (
        <Category
          key={category.id}
          id={category.id}
          title={category.title}
          items={getFilteredItems(category.id)}
          filter={filters[category.id]}
          onFilterChange={(filter) => setFilters({ ...filters, [category.id]: filter })}
          onItemClick={onItemClick}
        />
      ))}
    </div>
  );
}
