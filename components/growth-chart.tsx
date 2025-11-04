import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WeighingRecord } from '@/services/dataService';

interface GrowthChartProps {
  records: WeighingRecord[];
  metric: 'beratBadan' | 'tinggiBadan';
  title: string;
  unit: string;
  color: string;
}

const { width: screenWidth } = Dimensions.get('window');
const chartWidth = screenWidth - 64; // 32px padding each side
const chartHeight = 200;

export function GrowthChart({ records, metric, title, unit, color }: GrowthChartProps) {
  if (records.length === 0) {
    return (
      <ThemedView style={styles.emptyChart}>
        <ThemedText style={styles.emptyText}>
          Belum ada data untuk {title.toLowerCase()}
        </ThemedText>
      </ThemedView>
    );
  }

  // Sort records by date
  const sortedRecords = [...records].sort((a, b) => 
    new Date(a.tanggalTimbang).getTime() - new Date(b.tanggalTimbang).getTime()
  );

  // Get min and max values for scaling
  const values = sortedRecords.map(r => r[metric]);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue;

  // Create SVG-like path string for the chart line
  const points = sortedRecords.map((record, index) => {
    const x = (index / (sortedRecords.length - 1)) * (chartWidth - 40); // 40px for padding
    const normalizedValue = valueRange > 0 ? (record[metric] - minValue) / valueRange : 0.5;
    const y = chartHeight - 40 - (normalizedValue * (chartHeight - 80)); // 40px top/bottom padding
    return { x: x + 20, y, value: record[metric], date: record.tanggalTimbang };
  });

  return (
    <ThemedView style={styles.chartContainer}>
      <ThemedText style={styles.chartTitle}>{title}</ThemedText>
      
      <ThemedView style={styles.chart}>
        <View style={[styles.chartArea, { width: chartWidth, height: chartHeight }]}>
          {/* Y-axis labels */}
          <View style={styles.yAxis}>
            <ThemedText style={styles.axisLabel}>{maxValue.toFixed(1)}</ThemedText>
            <ThemedText style={styles.axisLabel}>{((maxValue + minValue) / 2).toFixed(1)}</ThemedText>
            <ThemedText style={styles.axisLabel}>{minValue.toFixed(1)}</ThemedText>
          </View>

          {/* Chart content */}
          <View style={styles.chartContent}>
            {/* Grid lines */}
            <View style={styles.gridLines}>
              <View style={[styles.gridLine, styles.horizontalLine, { top: '25%' }]} />
              <View style={[styles.gridLine, styles.horizontalLine, { top: '50%' }]} />
              <View style={[styles.gridLine, styles.horizontalLine, { top: '75%' }]} />
            </View>

            {/* Data points and line */}
            <View style={styles.dataLayer}>
              {/* Draw line segments */}
              {points.slice(0, -1).map((point, index) => {
                const nextPoint = points[index + 1];
                const lineLength = Math.sqrt(
                  Math.pow(nextPoint.x - point.x, 2) + Math.pow(nextPoint.y - point.y, 2)
                );
                const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);
                
                return (
                  <View
                    key={index}
                    style={[
                      styles.line,
                      {
                        left: point.x,
                        top: point.y,
                        width: lineLength,
                        backgroundColor: color,
                        transform: [{ rotate: `${angle}deg` }],
                      },
                    ]}
                  />
                );
              })}

              {/* Data points */}
              {points.map((point, index) => (
                <View key={index} style={styles.pointContainer}>
                  <View
                    style={[
                      styles.dataPoint,
                      {
                        left: point.x - 4,
                        top: point.y - 4,
                        backgroundColor: color,
                      },
                    ]}
                  />
                  
                  {/* Value label */}
                  <View
                    style={[
                      styles.valueLabel,
                      {
                        left: point.x - 20,
                        top: point.y - 25,
                      },
                    ]}
                  >
                    <ThemedText style={styles.valueLabelText}>
                      {point.value} {unit}
                    </ThemedText>
                  </View>
                </View>
              ))}
            </View>

            {/* X-axis labels */}
            <View style={styles.xAxisLabels}>
              {points.map((point, index) => (
                <View
                  key={index}
                  style={[
                    styles.xAxisLabel,
                    { left: point.x - 30 },
                  ]}
                >
                  <ThemedText style={styles.xAxisLabelText}>
                    {new Date(point.date).toLocaleDateString('id-ID', { 
                      day: '2-digit', 
                      month: '2-digit' 
                    })}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Unit label */}
        <ThemedText style={styles.unitLabel}>{unit}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  chartContainer: {
    marginVertical: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
    color: '#333',
  },
  chart: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  chartArea: {
    position: 'relative',
  },
  yAxis: {
    position: 'absolute',
    left: 0,
    top: 20,
    height: chartHeight - 80,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  axisLabel: {
    fontSize: 12,
    color: '#666',
  },
  chartContent: {
    marginLeft: 40,
    position: 'relative',
    width: chartWidth - 40,
    height: chartHeight - 40,
  },
  gridLines: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 20,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: '#f0f0f0',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
  },
  dataLayer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 20,
  },
  line: {
    position: 'absolute',
    height: 2,
    transformOrigin: 'left center',
  },
  pointContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  dataPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#fff',
  },
  valueLabel: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    width: 40,
    alignItems: 'center',
  },
  valueLabelText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '500',
  },
  xAxisLabels: {
    position: 'absolute',
    bottom: -20,
    width: '100%',
    height: 20,
  },
  xAxisLabel: {
    position: 'absolute',
    width: 60,
    alignItems: 'center',
  },
  xAxisLabelText: {
    fontSize: 10,
    color: '#666',
    transform: [{ rotate: '-45deg' }],
  },
  unitLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  emptyChart: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginVertical: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
});