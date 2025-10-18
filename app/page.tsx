'use client';

import { useState, useEffect } from 'react';
import { WatchlistItem, CategoryType, MediaType } from '@/types';
import { sampleData } from '@/lib/sampleData';
import Sidebar from '@/components/Sidebar';
import CategoryGrid from '@/components/CategoryGrid';
import EditPanel from '@/components/EditPanel';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import ItemCard from '@/components/ItemCard';

export default function Home() {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editingItem, setEditingItem] = useState<WatchlistItem | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('watchlist');
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(sampleData);
    }
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('watchlist', JSON.stringify(items));
    }
  }, [items]);

  const addItem = (item: Omit<WatchlistItem, 'id' | 'category'>) => {
    const newItem: WatchlistItem = {
      ...item,
      id: Date.now().toString(),
      category: 'planning'
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, updates: Partial<WatchlistItem>) => {
    setItems(items.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    setEditingItem(null);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const itemId = active.id as string;
    const newCategory = over.id as CategoryType;

    if (newCategory === 'watching' || newCategory === 'planning' || newCategory === 'watched' || newCategory === 'dropped') {
      updateItem(itemId, { category: newCategory });
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'watchlist.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setItems(imported);
      } catch (error) {
        console.error('Error importing data:', error);
      }
    };
    reader.readAsText(file);
  };

  const activeItem = activeId ? items.find(item => item.id === activeId) : null;

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
        <Sidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          onAddItem={addItem}
          onExport={exportData}
          onImport={importData}
        />
        
        <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-80' : 'ml-16'} p-8`}>
          <CategoryGrid
            items={items}
            onItemClick={setEditingItem}
          />
        </main>

        {editingItem && (
          <EditPanel
            item={editingItem}
            onUpdate={(updates) => updateItem(editingItem.id, updates)}
            onDelete={() => deleteItem(editingItem.id)}
            onClose={() => setEditingItem(null)}
          />
        )}

        <DragOverlay>
          {activeItem ? (
            <div className="opacity-50">
              <ItemCard item={activeItem} onClick={() => {}} />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
