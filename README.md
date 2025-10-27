# ぶらぶら Burabura

A simple travel app for Japan, focusing on creating daily itineraries of walking, exploring neighborhoods, and finding good food.

**Burabura** (ぶらぶら) means "wandering" or "strolling aimlessly" in Japanese - exactly what this app helps you do!

## Features

- **Neighborhood Guides**: Discover curated Tokyo neighborhoods (Shimokitazawa & Yanaka to start)
- **Walking Itineraries**: Follow step-by-step walking routes with estimated times and distances
- **Food Discovery**: Find the best cafes, restaurants, izakayas, and street food spots
- **Interactive Maps**: View all stops on Leaflet-powered maps with numbered markers
- **Save & Customize**: Save your favorite itineraries to access later (stored in browser localStorage)
- **Responsive Design**: Works beautifully on desktop and mobile

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet.js
- **Data**: Static JSON files (curated content)
- **Storage**: Browser localStorage for saved itineraries

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
burabura/
├── app/
│   ├── page.tsx                    # Home page with neighborhood listing
│   ├── layout.tsx                  # Root layout with metadata
│   ├── neighborhoods/[id]/         # Dynamic neighborhood detail pages
│   ├── itineraries/[id]/           # Dynamic itinerary detail pages
│   └── saved/                      # Saved itineraries page
├── components/
│   ├── Header.tsx                  # Shared navigation header
│   ├── Map.tsx                     # Leaflet map component
│   └── SaveButton.tsx              # Save itinerary button
├── data/
│   ├── neighborhoods.json          # Neighborhood data
│   ├── foodSpots.json             # Restaurant/cafe data
│   └── itineraries.json           # Itinerary data
├── lib/
│   ├── data.ts                    # Data fetching utilities
│   └── storage.ts                 # localStorage utilities
└── types/
    └── index.ts                   # TypeScript type definitions
```

## Adding New Content

### Add a Neighborhood

Edit `data/neighborhoods.json`:

```json
{
  "id": "new-neighborhood",
  "name": "Neighborhood Name",
  "nameJp": "日本語名",
  "description": "Description of the neighborhood...",
  "bestTime": "Morning to afternoon",
  "walkingTime": "2-3 hours",
  "vibe": ["traditional", "artsy", "foodie"],
  "coordinates": {
    "lat": 35.xxxx,
    "lng": 139.xxxx
  }
}
```

### Add a Food Spot

Edit `data/foodSpots.json`:

```json
{
  "id": "new-spot",
  "name": "Restaurant Name",
  "nameJp": "日本語名",
  "type": "cafe",
  "cuisine": "Japanese",
  "priceRange": "¥¥",
  "neighborhoodId": "neighborhood-id",
  "mustTry": ["Dish 1", "Dish 2"],
  "coordinates": {
    "lat": 35.xxxx,
    "lng": 139.xxxx
  },
  "description": "Description...",
  "hours": "10:00-22:00"
}
```

### Add an Itinerary

Edit `data/itineraries.json` - see existing examples for the full structure.

## Future Enhancements

- **User Authentication**: Allow users to create accounts and sync saved itineraries
- **Custom Itinerary Builder**: Drag-and-drop interface to create custom routes
- **More Neighborhoods**: Expand to cover all of Tokyo, then other Japanese cities
- **User Reviews**: Add ratings and reviews for food spots
- **Transit Integration**: Include train/bus directions between neighborhoods
- **Offline Support**: PWA with offline map caching
- **Multi-language**: Support English, Japanese, and other languages
- **Photo Galleries**: Add images for neighborhoods and food spots

## License

MIT

## Contributing

Contributions welcome! Feel free to:
- Add new neighborhoods and itineraries
- Improve the UI/UX
- Add new features
- Fix bugs

Built for wanderers who love walking, exploring, and eating their way through Tokyo.
