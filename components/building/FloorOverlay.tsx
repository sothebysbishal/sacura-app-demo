import React from "react";
import { Path } from "react-native-svg";

interface FloorOverlayProps {
  path: string;
  floorIdx: number;
  isSelected: boolean;
  onPress: (event: any) => void;
}

export default function FloorOverlay({
  path,
  floorIdx,
  isSelected,
  onPress,
}: FloorOverlayProps) {
  const getFillColor = () => {
    if (isSelected) return "rgb(138, 239, 184)";
    return "rgba(34, 197, 94, 0.8)";
  };

  return <Path d={path} fill={getFillColor()} onPress={onPress} />;
}
