import { buildingImages } from "@/constants/buildingData";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";

interface BuildingImageProps {
  onImageLoad: () => void;
  onZoomComplete: () => void;
  children?: React.ReactNode;
}

export default function BuildingImage({
  onImageLoad,
  onZoomComplete,
  children,
}: BuildingImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const scaleX = useRef(new Animated.Value(1)).current;
  const scaleY = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const blurOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (imageLoaded) {
      Animated.parallel([
        Animated.timing(scaleX, {
          toValue: 2.3,
          duration: 1000,
          delay: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleY, {
          toValue: 2.3,
          duration: 1000,
          delay: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -45,
          duration: 1000,
          delay: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -20,
          duration: 1000,
          delay: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(blurOpacity, {
          toValue: 0,
          duration: 500,
          delay: 1500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onImageLoad();
        setTimeout(() => {
          onZoomComplete();
        }, 100);
      });
    }
  }, [imageLoaded, onImageLoad]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <View style={styles.imageContainer}>
      <Animated.View
        style={[
          styles.imageWrapper,
          {
            transform: [
              { scaleX: scaleX },
              { scaleY: scaleY },
              { translateX: translateX },
              { translateY: translateY },
            ],
          },
        ]}
      >
        {/* Low-res placeholder image */}
        <Image
          source={{ uri: buildingImages.lowRes }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Blur overlay that fades out */}
        <Animated.View style={[styles.blurOverlay, { opacity: blurOpacity }]} />

        {/* High-res image */}
        <Image
          source={{ uri: buildingImages.highRes }}
          style={styles.image}
          resizeMode="cover"
          onLoad={handleImageLoad}
        />

        {/* SVG overlay with same transform as image */}
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  imageWrapper: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  blurOverlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    zIndex: 2,
  },
});
