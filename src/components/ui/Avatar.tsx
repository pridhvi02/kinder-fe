import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface AvatarProps {
  size?: number;
  source?: { uri: string };
  fallback?: string;
  className?: string;
}

interface AvatarImageProps {
  source: { uri: string };
  alt?: string;
}

interface AvatarFallbackProps {
  children: React.ReactNode;
}

export function Avatar({ size = 40, source, fallback, className }: AvatarProps) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {source ? (
        <Image source={source} style={styles.image} />
      ) : (
        <View style={[styles.fallback, { backgroundColor: '#007AFF' }]}>
          <Text style={[styles.fallbackText, { fontSize: size * 0.4 }]}>
            {fallback || '?'}
          </Text>
        </View>
      )}
    </View>
  );
}

export function AvatarImage({ source, alt }: AvatarImageProps) {
  return <Image source={source} style={styles.image} accessibilityLabel={alt} />;
}

export function AvatarFallback({ children }: AvatarFallbackProps) {
  return (
    <View style={[styles.fallback, { backgroundColor: '#F2F2F7' }]}>
      <Text style={styles.fallbackText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#F2F2F7',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    color: '#3C3C43',
    fontWeight: '600',
  },
});
