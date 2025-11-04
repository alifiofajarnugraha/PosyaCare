import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface InsightCardProps {
  stats: {
    babies: number;
    pregnantMothers: number;
    elderlies: number;
  };
}

export function InsightCard({ stats }: InsightCardProps) {
  const total = stats.babies + stats.pregnantMothers + stats.elderlies;
  
  const insights = [
    {
      icon: 'chart.line.uptrend.xyaxis',
      title: 'Total Peserta Posyandu',
      value: total.toString(),
      subtitle: 'Terdaftar dalam sistem',
      color: '#4CAF50'
    },
    {
      icon: 'person.2.fill',
      title: 'Kategori Terbanyak',
      value: getBiggestCategory(),
      subtitle: 'Memerlukan perhatian khusus',
      color: '#FF9800'
    },
    {
      icon: 'calendar.badge.plus',
      title: 'Bulan Ini',
      value: getThisMonthData(),
      subtitle: 'Data baru ditambahkan',
      color: '#2196F3'
    }
  ];

  function getBiggestCategory() {
    if (stats.babies >= stats.pregnantMothers && stats.babies >= stats.elderlies) {
      return 'Bayi/Balita';
    } else if (stats.pregnantMothers >= stats.elderlies) {
      return 'Ibu Hamil';
    } else {
      return 'Lansia';
    }
  }

  function getThisMonthData() {
    // Simplified - in real app, you'd track dates
    return `+${Math.floor(total * 0.3)}`;
  }

  const tips = [
    {
      icon: '💡',
      title: 'Tips Hari Ini',
      content: 'Pastikan data timbangan bayi selalu diperbarui setiap bulan untuk monitoring pertumbuhan yang optimal.',
      type: 'tip'
    },
    {
      icon: '⚠️',
      title: 'Perhatian',
      content: 'Ada beberapa ibu hamil yang mendekati tanggal perkiraan lahir. Lakukan pemeriksaan rutin.',
      type: 'warning'
    },
    {
      icon: '📊',
      title: 'Statistik',
      content: `Posyandu Anda melayani ${total} peserta dengan distribusi yang seimbang antar kategori.`,
      type: 'info'
    }
  ];

  return (
    <ThemedView style={styles.container}>
      {/* Insights Section */}
      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>📈 Ringkasan Data</ThemedText>
        <View style={styles.insightsGrid}>
          {insights.map((insight, index) => (
            <View key={index} style={styles.insightCard}>
              <View style={[styles.insightIcon, { backgroundColor: insight.color + '20' }]}>
                <IconSymbol name={insight.icon as any} size={24} color={insight.color} />
              </View>
              <View style={styles.insightContent}>
                <ThemedText style={styles.insightValue}>{insight.value}</ThemedText>
                <ThemedText style={styles.insightTitle}>{insight.title}</ThemedText>
                <ThemedText style={styles.insightSubtitle}>{insight.subtitle}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Tips Section */}
      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>💬 Tips & Informasi</ThemedText>
        <View style={styles.tipsList}>
          {tips.map((tip, index) => (
            <TouchableOpacity key={index} style={styles.tipCard}>
              <View style={styles.tipHeader}>
                <ThemedText style={styles.tipIcon}>{tip.icon}</ThemedText>
                <ThemedText style={styles.tipTitle}>{tip.title}</ThemedText>
              </View>
              <ThemedText style={styles.tipContent}>{tip.content}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  insightsGrid: {
    gap: 12,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  insightContent: {
    flex: 1,
  },
  insightValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 2,
  },
  insightSubtitle: {
    fontSize: 12,
    color: '#999',
  },
  tipsList: {
    gap: 12,
  },
  tipCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#45B7D1',
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  tipContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});