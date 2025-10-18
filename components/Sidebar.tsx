'use client';

import { useState, useRef } from 'react';
import { Search, Plus, Upload, Download, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { searchAll } from '@/lib/api';
import { SearchResult, MediaType } from '@/types';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onAddItem: (item: { title: string; poster: string; type: MediaType; score?: number; notes?: string }) => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Sidebar({ isOpen, onToggle, onAddItem, onExport, onImport }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualPoster, setManualPoster] = useState('');
  const [manualType, setManualType] = useState<MediaType>('movie');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    const results = await searchAll(query);
    setSearchResults(results);
    setIsSearching(false);
  };

  const handleSelectResult = (result: SearchResult) => {
    onAddItem({
      title: result.title,
      poster: result.poster,
      type: result.type
    });
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleManualAdd = () => {
    if (manualTitle.trim()) {
      onAddItem({
        title: manualTitle,
        poster: manualPoster || '/placeholder.png',
        type: manualType
      });
      setManualTitle('');
      setManualPoster('');
      setShowManualAdd(false);
    }
  };

  return (
    <>
      <button
        onClick={onToggle}
        className={`fixed top-4 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all ${
          isOpen ? 'left-72' : 'left-4'
        }`}
      >
        {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </button>

      <aside
        className={`fixed left-0 top-0 h-full bg-white/5 backdrop-blur-xl border-r border-white/10 transition-all duration-300 z-40 ${
          isOpen ? 'w-80' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="p-6 h-full overflow-y-auto">
          <h1 className="text-2xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Watchlist
          </h1>

          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search movies & TV shows..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
              />
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl border border-white/10 rounded-lg max-h-96 overflow-y-auto z-50">
                  {searchResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => handleSelectResult(result)}
                      className="w-full p-3 flex items-center gap-3 hover:bg-white/10 transition-colors text-left"
                    >
                      <img
                        src={result.poster}
                        alt={result.title}
                        className="w-12 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{result.title}</div>
                        <div className="text-xs text-gray-400">
                          {result.type === 'movie' ? 'Movie' : 'TV Show'} {result.year && `• ${result.year}`}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowManualAdd(!showManualAdd)}
              className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Plus size={18} />
              Manual Add
            </button>

            {showManualAdd && (
              <div className="space-y-3 p-4 bg-white/5 rounded-lg border border-white/10">
                <input
                  type="text"
                  placeholder="Title"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-white/30"
                />
                <input
                  type="text"
                  placeholder="Poster URL (optional)"
                  value={manualPoster}
                  onChange={(e) => setManualPoster(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-white/30"
                />
                <select
                  value={manualType}
                  onChange={(e) => setManualType(e.target.value as MediaType)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-white/30"
                >
                  <option value="movie">Movie</option>
                  <option value="tv">TV Show</option>
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={handleManualAdd}
                    className="flex-1 py-2 bg-white/20 hover:bg-white/30 rounded transition-colors"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowManualAdd(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={onExport}
                className="w-full py-2 px-4 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <Download size={16} />
                Export
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2 px-4 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <Upload size={16} />
                Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={onImport}
                className="hidden"
              />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
