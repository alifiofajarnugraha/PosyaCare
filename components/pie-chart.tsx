import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';

interface PieChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
    percentage: number;
  }>;
}

const { width: screenWidth } = Dimensions.get('window');

export function PieChart({ data }: PieChartProps) {
  // Responsif sizing
  const isSmallScreen = screenWidth < 380;
  const chartSize = isSmallScreen ? 160 : 200;
  const radius = chartSize / 2 - 10;
  const centerX = chartSize / 2;
  const centerY = chartSize / 2;

  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  if (total === 0) {
    return (
      <View style={styles.emptyChart}>
        <Text style={styles.emptyText}>Belum ada data</Text>
      </View>
    );
  }

  // Buat segmen pie chart
  let currentAngle = -90; // Mulai dari atas (12 o'clock)
  const segments = data.map(item => {
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');
    
    currentAngle += angle;
    
    return {
      ...item,
      pathData,
      angle,
      startAngle,
      endAngle
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Distribusi Data Posyandu</Text>
      
      <View style={styles.content}>
        {/* Pie Chart */}
        <View style={styles.chartWrapper}>
          <Svg width={chartSize} height={chartSize}>
            {segments.map((segment, index) => (
              <Path
                key={`segment-${index}`}
                d={segment.pathData}
                fill={segment.color}
                stroke="#ffffff"
                strokeWidth="2"
              />
            ))}
            
            {/* Center circle */}
            <Circle
              cx={centerX}
              cy={centerY}
              r={radius * 0.45}
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="2"
            />
            
            <SvgText
              x={centerX}
              y={centerY - 8}
              textAnchor="middle"
              fontSize="14"
              fontWeight="600"
              fill="#64748b"
            >
              Total
            </SvgText>
            
            <SvgText
              x={centerX}
              y={centerY + 12}
              textAnchor="middle"
              fontSize="24"
              fontWeight="bold"
              fill="#1e293b"
            >
              {total}
            </SvgText>
          </Svg>
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          {data.map((item, index) => (
            <View key={`legend-${index}`} style={styles.legendItem}>
              <View style={[styles.colorDot, { backgroundColor: item.color }]} />
              <View style={styles.legendTextContainer}>
                <Text style={styles.legendLabel} numberOfLines={1}>
                  {item.label}
                </Text>
                <Text style={styles.legendValue}>
                  {item.value} • {item.percentage.toFixed(1)}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginRight: 10,
  },
  legend: {
    flex: 1,
    minWidth: 160,
    maxWidth: 220,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  legendTextContainer: {
    flex: 1,
  },
  legendLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 3,
  },
  legendValue: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
  },
  emptyChart: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    fontWeight: '500',
  },
});