export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Neighborhood {
  id: string;
  name: string;
  nameJp: string;
  description: string;
  bestTime: string;
  walkingTime: string;
  vibe: string[];
  coordinates: Coordinates;
  imageUrl?: string;
}

export interface FoodSpot {
  id: string;
  name: string;
  nameJp?: string;
  type: 'cafe' | 'restaurant' | 'izakaya' | 'ramen' | 'street-food' | 'bakery' | 'bar' | 'teahouse';
  cuisine: string;
  priceRange: '¥' | '¥¥' | '¥¥¥' | '¥¥¥¥';
  neighborhoodId: string;
  mustTry: string[];
  coordinates: Coordinates;
  description?: string;
  hours?: string;
}

export interface ItineraryStop {
  type: 'food' | 'attraction' | 'shop' | 'viewpoint' | 'temple';
  foodSpotId?: string;
  name: string;
  nameJp?: string;
  time: string;
  duration: string;
  coordinates: Coordinates;
  description: string;
  notes?: string;
}

export interface Itinerary {
  id: string;
  neighborhoodId: string;
  title: string;
  description: string;
  duration: string;
  distance: string;
  difficulty: 'easy' | 'moderate' | 'challenging';
  stops: ItineraryStop[];
  tips?: string[];
}

export interface SavedItinerary extends Itinerary {
  savedAt: string;
  customized: boolean;
}
