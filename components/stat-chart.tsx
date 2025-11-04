import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface StatChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
    percentage: number;
  }>;
}

const { width: screenWidth } = Dimensions.get('window');
const chartSize = Math.min(screenWidth - 100, 200);

export function StatChart({ data }: StatChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  if (total === 0) {
    return (
      <View style={styles.emptyChart}>
        <ThemedText style={styles.emptyText}>Belum ada data</ThemedText>
      </View>
    );
  }

  // Calculate angles for each segment
  let currentAngle = 0;
  const segments = data.map(item => {
    const angle = (item.value / total) * 360;
    const segment = {
      ...item,
      startAngle: currentAngle,
      endAngle: currentAngle + angle,
      angle
    };
    currentAngle += angle;
    return segment;
  });

  return (
    <View style={styles.chartContainer}>
      <ThemedText style={styles.chartTitle}>Distribusi Data Posyandu</ThemedText>
      
      <View style={styles.chart}>
        {/* Donut Chart */}
        <View style={[styles.donutChart, { width: chartSize, height: chartSize }]}>
          {segments.map((segment, index) => {
            if (segment.value === 0) return null;
            
            return (
              <View
                key={index}
                style={[
                  styles.segment,
                  {
                    backgroundColor: segment.color,
                    transform: [
                      { rotate: `${segment.startAngle}deg` }
                    ],
                  }
                ]}
              />
            );
          })}
          
          {/* Center circle with total - Teal themed */}
          <LinearGradient
            colors={['#088395', '#0a4d68']}
            style={styles.centerCircle}
          >
            <ThemedText style={styles.totalNumber}>{total}</ThemedText>
            <ThemedText style={styles.totalLabel}>Total Data</ThemedText>
          </LinearGradient>
        </View>

        {/* Legend - Dark themed */}
        <View style={styles.legend}>
          {data.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: item.color }]} />
              <View style={styles.legendText}>
                <ThemedText style={styles.legendLabel}>{item.label}</ThemedText>
                <ThemedText style={styles.legendValue}>
                  {item.value} ({item.percentage.toFixed(1)}%)
                </ThemedText>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chartContainer: {
    backgroundColor: 'transparent',
    borderRadius: 24,
    padding: 24,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
    color: '#f1f5f9',
  },
  chart: {
    alignItems: 'center',
  },
  donutChart: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: chartSize / 2,
    overflow: 'hidden',
    backgroundColor: 'rgba(10, 77, 104, 0.3)',
  },
  segment: {
    position: 'absolute',
    width: chartSize,
    height: chartSize / 2,
    borderTopLeftRadius: chartSize / 2,
    borderTopRightRadius: chartSize / 2,
    transformOrigin: `${chartSize / 2}px ${chartSize / 2}px`,
  },
  centerCircle: {
    position: 'absolute',
    width: chartSize * 0.6,
    height: chartSize * 0.6,
    borderRadius: (chartSize * 0.6) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  totalNumber: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  totalLabel: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 4,
    fontWeight: '500',
  },
  legend: {
    marginTop: 28,
    width: '100%',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  legendText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  legendLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#e2e8f0',
  },
  legendValue: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '600',
  },
  emptyChart: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    fontStyle: 'italic',
    fontWeight: '500',
  },
});