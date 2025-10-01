import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface FloorDetailsPanelProps {
  floorIdx: number;
  onClose: () => void;
  position?: { x: number; y: number };
}

export default function FloorDetailsPanel({
  floorIdx,
  onClose,
  position,
}: FloorDetailsPanelProps) {
  return (
    <TouchableWithoutFeedback onPress={onClose}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={() => {}}>
          <View
            style={[
              styles.tooltipContainer,
              position
                ? {
                    left: Math.max(20, Math.min(position.x - 20, 180)),
                    top: Math.max(50, position.y - 360),
                  }
                : {
                    left: 0,
                    top: 0,
                  },
            ]}
          >
            <View style={styles.tooltip}>
              {/* Close button */}
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>

              <View style={styles.tooltipContent}>
                <Text style={styles.tooltipTitle}>
                  Floor No. {floorIdx + 1}
                </Text>

                <View style={styles.tooltipDetails}>
                  <View style={styles.tooltipRow}>
                    <Text style={styles.tooltipLabel}>2,3 Beds</Text>
                    <Text style={styles.tooltipLabel}>1,132 - 3,037 SQ.FT</Text>
                  </View>
                  <View style={styles.tooltipRow}>
                    <Text style={styles.tooltipLabel}>4 Units</Text>
                    <Text style={styles.tooltipLabel}>Available</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.tooltipButton}
                  activeOpacity={0.8}
                >
                  <Text style={styles.tooltipButtonText}>View Floor Plan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
  },
  tooltipContainer: {
    position: "absolute",
    zIndex: 100,
  },
  tooltip: {
    backgroundColor: "#ffffff",
    borderRadius: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    minWidth: 220,
    maxWidth: 320,
    borderWidth: 2,
    borderColor: "#3b82f6",
  },
  tooltipContent: {
    padding: 8,
  },
  tooltipTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 12,
    textAlign: "center",
  },
  tooltipDetails: {
    marginBottom: 12,
  },
  tooltipRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  tooltipLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "500",
  },
  tooltipButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 0,
    alignSelf: "center",
  },
  tooltipButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "500",
  },
  closeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 101,
  },
  closeButtonText: {
    color: "#64748b",
    fontSize: 16,
    fontWeight: "600",
  },
});
