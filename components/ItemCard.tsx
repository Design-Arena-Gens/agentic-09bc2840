'use client';

import { WatchlistItem } from '@/types';
import { useDraggable } from '@dnd-kit/core';
import { Star } from 'lucide-react';

interface ItemCardProps {
  item: WatchlistItem;
  onClick: () => void;
}

export default function ItemCard({ item, onClick }: ItemCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group relative cursor-pointer transition-all ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <div
        onClick={onClick}
        className="relative aspect-[2/3] rounded-lg overflow-hidden bg-white/5 border border-white/10 hover:border-white/30 transition-all hover:scale-105"
      >
        <img
          src={item.poster}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder.png';
          }}
        />
        {item.score && (
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
            <Star size={12} fill="gold" color="gold" />
            <span className="text-xs font-semibold">{item.score}</span>
          </div>
        )}
      </div>
      <div className="mt-2 text-sm font-medium truncate">{item.title}</div>
    </div>
  );
}
