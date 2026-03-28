import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScarcityBadge({ slotsLeft, soldOut }) {
  if (soldOut) {
    return (
      <View style={[styles.badge, styles.soldOut]}>
        <Text style={styles.soldOutText}>Sold Out</Text>
      </View>
    );
  }
  const color = slotsLeft <= 3 ? '#FF4444' : slotsLeft <= 6 ? '#FF8C00' : '#32CD32';
  return (
    <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color }]}>
      <Text style={[styles.text, { color }]}>🔥 Only {slotsLeft} slots left!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  soldOut: {
    backgroundColor: '#FF444422',
    borderColor: '#FF4444',
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
  },
  soldOutText: {
    color: '#FF4444',
    fontSize: 11,
    fontWeight: '600',
  },
});
