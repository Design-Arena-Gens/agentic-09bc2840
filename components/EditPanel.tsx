'use client';

import { useState } from 'react';
import { WatchlistItem } from '@/types';
import { X, Trash2 } from 'lucide-react';

interface EditPanelProps {
  item: WatchlistItem;
  onUpdate: (updates: Partial<WatchlistItem>) => void;
  onDelete: () => void;
  onClose: () => void;
}

export default function EditPanel({ item, onUpdate, onDelete, onClose }: EditPanelProps) {
  const [title, setTitle] = useState(item.title);
  const [poster, setPoster] = useState(item.poster);
  const [notes, setNotes] = useState(item.notes || '');

  const handleSave = () => {
    onUpdate({ title, poster, notes });
  };

  const handleScoreClick = (score: number) => {
    onUpdate({ score });
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-md w-full animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Edit Item</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2 text-gray-300">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleSave}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Poster URL</label>
            <input
              type="text"
              value={poster}
              onChange={(e) => setPoster(e.target.value)}
              onBlur={handleSave}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Score</label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                <button
                  key={score}
                  onClick={() => handleScoreClick(score)}
                  className={`py-2 rounded-lg transition-all ${
                    item.score === score
                      ? 'bg-white/30 scale-110'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleSave}
              rows={4}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors resize-none"
              placeholder="Add your notes here..."
            />
          </div>

          <button
            onClick={onDelete}
            className="w-full py-3 bg-red-500/20 hover:bg-red-500/30 rounded-lg flex items-center justify-center gap-2 transition-colors border border-red-500/30"
          >
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
