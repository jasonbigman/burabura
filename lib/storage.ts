import { SavedItinerary, Itinerary } from '@/types';

const STORAGE_KEY = 'burabura_saved_itineraries';

export function getSavedItineraries(): SavedItinerary[] {
  if (typeof window === 'undefined') return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading saved itineraries:', error);
    return [];
  }
}

export function saveItinerary(itinerary: Itinerary, customized: boolean = false): void {
  if (typeof window === 'undefined') return;

  try {
    const saved = getSavedItineraries();
    const newSaved: SavedItinerary = {
      ...itinerary,
      savedAt: new Date().toISOString(),
      customized,
    };

    // Remove existing version if present
    const filtered = saved.filter((s) => s.id !== itinerary.id);
    filtered.push(newSaved);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error saving itinerary:', error);
  }
}

export function removeSavedItinerary(id: string): void {
  if (typeof window === 'undefined') return;

  try {
    const saved = getSavedItineraries();
    const filtered = saved.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing saved itinerary:', error);
  }
}

export function isItinerarySaved(id: string): boolean {
  const saved = getSavedItineraries();
  return saved.some((s) => s.id === id);
}
