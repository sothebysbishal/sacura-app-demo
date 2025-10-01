# Building Components

This directory contains modular components for the building floor selection feature, broken down for better maintainability and reusability.

## Components

### `BuildingHeader.tsx`

- Displays the building title, subtitle, and legend
- Shows "One Za'abeel", "Tower - B", and available units count
- Includes color-coded legend for available/reserved units

### `BuildingImage.tsx`

- Handles the building image display with zoom animation
- Manages progressive image loading (low-res to high-res)
- Includes blur overlay that fades out after image loads
- Triggers callback when image is fully loaded

### `FloorSVG.tsx`

- Renders the SVG overlay with interactive floor paths
- Maps through all floor paths and renders interactive ones
- Uses `FloorOverlay` components for individual floor interactions
- Handles floor selection and highlighting

### `FloorOverlay.tsx`

- Individual floor path component
- Handles floor selection state and styling
- Provides touch interaction for floor selection
- Manages color changes based on selection state

### `FloorDetailsPanel.tsx`

- Bottom sheet panel that slides up when a floor is selected
- Displays floor details (bedrooms, area, units, status)
- Includes "View Floor Plan" and "Close" buttons
- Animated panel with proper styling

## Data

### `buildingData.ts` (in constants/)

- Contains all floor paths and available floors data
- Exports building image URLs
- Centralized data management for easy updates

## Usage

```tsx
import BuildingView from "./components/BuildingView";

// In your screen component
<BuildingView show={1} />;
```

## Features

- ✅ Progressive image loading
- ✅ Smooth zoom and pan animations
- ✅ Interactive SVG floor mapping
- ✅ Floor selection with details panel
- ✅ Modular component architecture
- ✅ TypeScript support
- ✅ Responsive design
