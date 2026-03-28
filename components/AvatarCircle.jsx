import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AvatarCircle({ initials, color = '#32CD32', size = 44, fontSize = 16 }) {
  return (
    <View style={[styles.avatar, { backgroundColor: color, width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.text, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
});
