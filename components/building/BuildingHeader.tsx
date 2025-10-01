import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function BuildingHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>One Za&apos;abeel</Text>
      <View style={styles.subtitle}>
        <Text style={styles.subtitleText}>Tower - B</Text>
        <View style={styles.divider} />
        <Text style={styles.subtitleText}>Available Units - 108</Text>
      </View>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#22c55e" }]} />
          <Text style={styles.legendText}>Available Units</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#eab308" }]} />
          <Text style={styles.legendText}>Reserved Units</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "transparent",
    zIndex: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "400",
    color: "#3b82f6",
    marginBottom: 8,
  },
  subtitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  subtitleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3b82f6",
  },
  divider: {
    width: 2,
    height: 14,
    backgroundColor: "#3b82f6",
  },
  legend: {
    flexDirection: "row",
    gap: 20,
    marginTop: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 11,
    color: "#1e293b",
    fontWeight: "400",
  },
});
