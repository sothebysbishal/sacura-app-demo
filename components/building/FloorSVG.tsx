import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { allFloors, floors } from "../../constants/buildingData";
import FloorOverlay from "./FloorOverlay";

interface FloorSVGProps {
  selectedFloor: number | null;
  onFloorSelect: (floorIdx: number, position: { x: number; y: number }) => void;
}

export default function FloorSVG({
  selectedFloor,
  onFloorSelect,
}: FloorSVGProps) {
  return (
    <View style={styles.svgContainer}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 1702 1699"
        style={styles.svg}
        preserveAspectRatio="xMidYMid slice"
      >
        {floors.map((path, idx) => {
          if (allFloors.includes(idx)) {
            return (
              <FloorOverlay
                key={idx}
                path={path}
                floorIdx={idx}
                isSelected={selectedFloor === idx}
                onPress={(event) => {
                  // Calculate approximate position based on floor index
                  // Higher floors are higher on the building
                  const y = 1200 - idx * 15; // Approximate Y position
                  const x = 850; // Approximate X position (center of building)
                  onFloorSelect(idx, { x, y });
                }}
              />
            );
          }
          return <Path key={idx} d={path} fill="transparent" />;
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  svgContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 10,
  },
  svg: {
    width: "100%",
    height: "100%",
  },
});
