import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AvatarCircle from './AvatarCircle';

export default function ChefCard({ chef, onPress, onFollowToggle, followed }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <AvatarCircle initials={chef.initials} color={chef.avatarColor} size={52} fontSize={18} />
      <View style={styles.info}>
        <Text style={styles.name}>{chef.name}</Text>
        <Text style={styles.specialty}>{chef.specialty}</Text>
        <Text style={styles.stats}>⭐ {chef.rating} · {chef.totalOrders} orders</Text>
      </View>
      <TouchableOpacity
        style={[styles.followBtn, followed && styles.followingBtn]}
        onPress={(e) => { e.stopPropagation(); onFollowToggle(); }}
        activeOpacity={0.8}
      >
        <Text style={[styles.followText, followed && styles.followingText]}>
          {followed ? '✓ Following' : '+ Follow'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242424',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: '#F5F5F5',
    fontSize: 15,
    fontWeight: '600',
  },
  specialty: {
    color: '#A0A0A0',
    fontSize: 12,
    marginTop: 2,
  },
  stats: {
    color: '#A0A0A0',
    fontSize: 12,
    marginTop: 4,
  },
  followBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#32CD32',
    backgroundColor: 'transparent',
  },
  followingBtn: {
    backgroundColor: '#32CD3222',
  },
  followText: {
    color: '#32CD32',
    fontSize: 12,
    fontWeight: '600',
  },
  followingText: {
    color: '#32CD32',
  },
});
