import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { IconSymbol } from './ui/icon-symbol';

interface DashboardCardProps {
  title: string;
  count: number;
  iconName: string;
  color: string;
  onPress?: () => void;
  style?: any;
}

export function DashboardCard({ title, count, iconName, color, onPress, style }: DashboardCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <ThemedView style={[styles.card, style]}>
        <View style={styles.cardContent}>
          <View style={styles.iconContainer}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <IconSymbol name={iconName} size={32} color={color} />
            </View>
          </View>
          <View style={styles.textContainer}>
            <ThemedText type="title" style={[styles.count, { color }]}>
              {count}
            </ThemedText>
            <ThemedText type="default" style={[styles.title, { color }]}>
              {title}
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 16,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  count: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    opacity: 0.8,
  },
});