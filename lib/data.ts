import { Neighborhood, FoodSpot, Itinerary } from '@/types';
import neighborhoodsData from '@/data/neighborhoods.json';
import foodSpotsData from '@/data/foodSpots.json';
import itinerariesData from '@/data/itineraries.json';

export function getNeighborhoods(): Neighborhood[] {
  return neighborhoodsData as Neighborhood[];
}

export function getNeighborhood(id: string): Neighborhood | undefined {
  return neighborhoodsData.find((n) => n.id === id) as Neighborhood | undefined;
}

export function getFoodSpots(): FoodSpot[] {
  return foodSpotsData as FoodSpot[];
}

export function getFoodSpotsByNeighborhood(neighborhoodId: string): FoodSpot[] {
  return foodSpotsData.filter(
    (spot) => spot.neighborhoodId === neighborhoodId
  ) as FoodSpot[];
}

export function getFoodSpot(id: string): FoodSpot | undefined {
  return foodSpotsData.find((spot) => spot.id === id) as FoodSpot | undefined;
}

export function getItineraries(): Itinerary[] {
  return itinerariesData as Itinerary[];
}

export function getItinerariesByNeighborhood(neighborhoodId: string): Itinerary[] {
  return itinerariesData.filter(
    (itinerary) => itinerary.neighborhoodId === neighborhoodId
  ) as Itinerary[];
}

export function getItinerary(id: string): Itinerary | undefined {
  return itinerariesData.find((itinerary) => itinerary.id === id) as
    | Itinerary
    | undefined;
}
