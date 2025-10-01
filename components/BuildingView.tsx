import { availableFloors } from "@/constants/buildingData";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import BuildingHeader from "./building/BuildingHeader";
import BuildingImage from "./building/BuildingImage";
import FloorDetailsPanel from "./building/FloorDetailsPanel";
import FloorSVG from "./building/FloorSVG";

export default function BuildingView() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [zoomComplete, setZoomComplete] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedFloorPosition, setSelectedFloorPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleZoomComplete = () => {
    setZoomComplete(true);
    // Set default floor selection (first available floor)
    setSelectedFloor(0);
    setSelectedFloorPosition({ x: 850, y: 1200 });
  };

  const handleFloorSelect = (
    floorIdx: number,
    position: { x: number; y: number }
  ) => {
    if (selectedFloor === null) {
      // If no floor selected, select the clicked floor
      setSelectedFloor(floorIdx);
      setSelectedFloorPosition(position);
    } else {
      // Find current floor index in available floors
      const currentIndex = availableFloors.indexOf(selectedFloor);
      const nextIndex = (currentIndex + 1) % availableFloors.length;
      const nextFloor = availableFloors[nextIndex];

      // Calculate position for next floor
      const nextY = 1200 - nextFloor * 15;
      const nextX = 850;

      setSelectedFloor(nextFloor);
      setSelectedFloorPosition({ x: nextX, y: nextY });
    }
  };

  const handleCloseDetails = () => {
    setSelectedFloor(null);
    setSelectedFloorPosition(null);
  };

  return (
    <View style={styles.container}>
      <BuildingHeader />

      <BuildingImage
        onImageLoad={handleImageLoad}
        onZoomComplete={handleZoomComplete}
      >
        {zoomComplete && (
          <FloorSVG
            selectedFloor={selectedFloor}
            onFloorSelect={handleFloorSelect}
          />
        )}
      </BuildingImage>

      {selectedFloor !== null && (
        <FloorDetailsPanel
          floorIdx={selectedFloor}
          onClose={handleCloseDetails}
          position={selectedFloorPosition || undefined}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
});
