import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface Props {
  username: string;
  uri?: string;
  size?: number;
}

export function Avatar({ username, uri, size = 36 }: Props): React.ReactElement {
  const dimension = { width: size, height: size, borderRadius: size / 2 };
  if (uri) {
    return <Image source={{ uri }} style={[styles.image, dimension]} />;
  }
  const initial = username ? username[0].toUpperCase() : '?';
  return (
    <View style={[styles.fallback, dimension]}>
      <Text style={[styles.initial, { fontSize: size * 0.45 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: '#E5E7EB' },
  fallback: {
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: '#FFFFFF', fontWeight: '700' },
});
