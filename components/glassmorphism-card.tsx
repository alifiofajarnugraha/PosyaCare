import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface GlassmorphismCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  colors?: string[];
}

export function GlassmorphismCard({ 
  children, 
  style, 
  colors = ['rgba(255,255,255,0.95)', 'rgba(248,250,252,0.85)'] 
}: GlassmorphismCardProps) {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={colors as any}
        style={styles.gradient}
      >
        <View style={styles.innerBorder}>
          {children}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  gradient: {
    flex: 1,
    borderRadius: 20,
  },
  innerBorder: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(71,85,105,0.08)',
  },
});