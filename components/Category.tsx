'use client';

import { WatchlistItem, CategoryType, MediaType } from '@/types';
import { useDroppable } from '@dnd-kit/core';
import ItemCard from './ItemCard';

interface CategoryProps {
  id: CategoryType;
  title: string;
  items: WatchlistItem[];
  filter: 'all' | MediaType;
  onFilterChange: (filter: 'all' | MediaType) => void;
  onItemClick: (item: WatchlistItem) => void;
}

export default function Category({ id, title, items, filter, onFilterChange, onItemClick }: CategoryProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 transition-all ${
        isOver ? 'border-white/30 bg-white/10' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => onFilterChange('all')}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              filter === 'all' ? 'bg-white/20' : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            All
          </button>
          <button
            onClick={() => onFilterChange('movie')}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              filter === 'movie' ? 'bg-white/20' : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            Movies
          </button>
          <button
            onClick={() => onFilterChange('tv')}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              filter === 'tv' ? 'bg-white/20' : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            TV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 min-h-48">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onClick={() => onItemClick(item)} />
        ))}
      </div>
    </div>
  );
}
