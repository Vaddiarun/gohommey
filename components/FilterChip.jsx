import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function FilterChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.activeChip]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#242424',
    borderWidth: 1,
    borderColor: '#2E2E2E',
    marginRight: 8,
  },
  activeChip: {
    backgroundColor: '#32CD32',
    borderColor: '#32CD32',
  },
  label: {
    color: '#A0A0A0',
    fontSize: 13,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
});
