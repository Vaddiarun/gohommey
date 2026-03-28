import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AvatarCircle from './AvatarCircle';
import ScarcityBadge from './ScarcityBadge';

export default function MealCard({ meal, onPress, onNotify }) {
  const isSoldOut = meal.soldOut;
  return (
    <TouchableOpacity
      style={[styles.card, isSoldOut && styles.soldOutCard]}
      onPress={!isSoldOut ? onPress : undefined}
      activeOpacity={isSoldOut ? 1 : 0.8}
    >
      <View style={styles.header}>
        <AvatarCircle initials={meal.initials} color={isSoldOut ? '#555' : meal.avatarColor} size={44} />
        <View style={styles.headerInfo}>
          <Text style={[styles.chefName, isSoldOut && styles.dimText]}>{meal.chefName}</Text>
          <Text style={[styles.rating, isSoldOut && styles.dimText]}>⭐ {meal.rating}</Text>
        </View>
        <View style={[styles.typeBadge, meal.type === 'veg' ? styles.vegBadge : styles.nonVegBadge]}>
          <Text style={styles.typeText}>{meal.type === 'veg' ? '🌱 Veg' : '🍗 Non-Veg'}</Text>
        </View>
      </View>
      <Text style={[styles.dishName, isSoldOut && styles.dimText]}>{meal.dishName}</Text>
      <Text style={[styles.description, isSoldOut && styles.dimText]}>{meal.description}</Text>
      <View style={styles.footer}>
        <Text style={[styles.price, isSoldOut && styles.dimText]}>₹{meal.price}</Text>
        {!isSoldOut && <ScarcityBadge slotsLeft={meal.slotsLeft} soldOut={false} />}
        {isSoldOut && <ScarcityBadge soldOut={true} />}
      </View>
      {isSoldOut && (
        <TouchableOpacity style={styles.notifyBtn} onPress={onNotify} activeOpacity={0.8}>
          <Text style={styles.notifyText}>🔔 Notify Me Next Time</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  soldOutCard: {
    opacity: 0.7,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 10,
  },
  chefName: {
    color: '#F5F5F5',
    fontSize: 14,
    fontWeight: '600',
  },
  rating: {
    color: '#A0A0A0',
    fontSize: 12,
    marginTop: 2,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  vegBadge: { backgroundColor: '#32CD3222' },
  nonVegBadge: { backgroundColor: '#FF8C0022' },
  typeText: { fontSize: 11, fontWeight: '600', color: '#F5F5F5' },
  dishName: {
    color: '#F5F5F5',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    color: '#A0A0A0',
    fontSize: 12,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: '#32CD32',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dimText: {
    color: '#555',
  },
  notifyBtn: {
    marginTop: 12,
    backgroundColor: '#2E2E2E',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  notifyText: {
    color: '#A0A0A0',
    fontSize: 13,
    fontWeight: '600',
  },
});
