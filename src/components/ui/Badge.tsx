import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const getContainerStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryContainer;
      case 'destructive':
        return styles.destructiveContainer;
      case 'outline':
        return styles.outlineContainer;
      default:
        return styles.defaultContainer;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryText;
      case 'destructive':
        return styles.destructiveText;
      case 'outline':
        return styles.outlineText;
      default:
        return styles.defaultText;
    }
  };

  return (
    <View style={[styles.badge, getContainerStyle()]}>
      <Text style={[styles.text, getTextStyle()]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
  // Container styles (for View)
  defaultContainer: {
    backgroundColor: '#007AFF',
  },
  secondaryContainer: {
    backgroundColor: '#F2F2F7',
  },
  destructiveContainer: {
    backgroundColor: '#FF3B30',
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#C7C7CC',
  },
  // Text styles (for Text)
  defaultText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#3C3C43',
  },
  destructiveText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: '#007AFF',
  },
});
