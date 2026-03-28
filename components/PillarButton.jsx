import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PillarButton({ icon, title, subtitle, onPress, disabled, badge }) {
  return (
    <TouchableOpacity
      style={[styles.card, disabled && styles.disabledCard]}
      onPress={!disabled ? onPress : undefined}
      activeOpacity={disabled ? 1 : 0.8}
    >
      <View style={styles.left}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.textBox}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, disabled && styles.dimText]}>{title}</Text>
            {badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.subtitle, disabled && styles.dimSubtext]}>{subtitle}</Text>
        </View>
      </View>
      {!disabled && <Text style={styles.arrow}>›</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  disabledCard: {
    opacity: 0.5,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: { fontSize: 28, marginRight: 14 },
  textBox: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: {
    color: '#F5F5F5',
    fontSize: 17,
    fontWeight: 'bold',
  },
  dimText: { color: '#555' },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 3,
  },
  dimSubtext: { color: '#444' },
  arrow: {
    color: '#32CD32',
    fontSize: 24,
    fontWeight: 'bold',
  },
  badge: {
    backgroundColor: '#FF8C0033',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FF8C00',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
