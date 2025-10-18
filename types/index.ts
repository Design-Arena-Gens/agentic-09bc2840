export type MediaType = 'movie' | 'tv';
export type CategoryType = 'watching' | 'planning' | 'watched' | 'dropped';

export interface WatchlistItem {
  id: string;
  title: string;
  poster: string;
  type: MediaType;
  category: CategoryType;
  score?: number;
  notes?: string;
}

export interface SearchResult {
  id: string;
  title: string;
  poster: string;
  type: MediaType;
  year?: string;
}
