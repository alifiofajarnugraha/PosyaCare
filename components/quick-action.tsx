import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { IconSymbol } from './ui/icon-symbol';

interface QuickActionProps {
  title: string;
  iconName: string;
  color: string;
  onPress?: () => void;
  style?: any;
}

export function QuickAction({ title, iconName, color, onPress, style }: QuickActionProps) {
  const colorScheme = useColorScheme();

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <ThemedView style={[styles.button, style]}>
        <IconSymbol name={iconName} size={24} color={color} />
        <ThemedText style={[styles.text, { color }]} numberOfLines={2}>
          {title}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 4,
  },
  button: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  text: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});