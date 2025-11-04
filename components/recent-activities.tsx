import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface RecentActivity {
  id: string;
  type: 'baby' | 'pregnant' | 'elderly' | 'weighing';
  title: string;
  subtitle: string;
  time: string;
  icon: string;
  color: string;
}

interface RecentActivitiesProps {
  activities: RecentActivity[];
  onSeeAll: () => void;
}

export function RecentActivities({ activities, onSeeAll }: RecentActivitiesProps) {
  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'baby': return 'Bayi/Balita';
      case 'pregnant': return 'Ibu Hamil';
      case 'elderly': return 'Lansia';
      case 'weighing': return 'Timbangan';
      default: return 'Data';
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>📋 Aktivitas Terbaru</ThemedText>
        <TouchableOpacity onPress={onSeeAll} style={styles.seeAllButton}>
          <ThemedText style={styles.seeAllText}>Lihat Semua</ThemedText>
          <IconSymbol name="chevron.right" size={14} color="#45B7D1" />
        </TouchableOpacity>
      </View>

      {activities.length === 0 ? (
        <View style={styles.emptyState}>
          <IconSymbol name="tray" size={48} color="#ccc" />
          <ThemedText style={styles.emptyText}>Belum ada aktivitas</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Mulai tambah data untuk melihat aktivitas terbaru
          </ThemedText>
        </View>
      ) : (
        <View style={styles.activitiesList}>
          {activities.slice(0, 5).map((activity, index) => (
            <View key={activity.id} style={[
              styles.activityItem,
              index === activities.slice(0, 5).length - 1 && styles.lastItem
            ]}>
              <View style={[styles.iconContainer, { backgroundColor: activity.color + '20' }]}>
                <IconSymbol name={activity.icon as any} size={20} color={activity.color} />
              </View>
              
              <View style={styles.activityContent}>
                <ThemedText style={styles.activityTitle}>{activity.title}</ThemedText>
                <ThemedText style={styles.activitySubtitle}>{activity.subtitle}</ThemedText>
                <View style={styles.activityMeta}>
                  <View style={[styles.typeBadge, { backgroundColor: activity.color + '15' }]}>
                    <ThemedText style={[styles.typeText, { color: activity.color }]}>
                      {getTypeLabel(activity.type)}
                    </ThemedText>
                  </View>
                  <ThemedText style={styles.activityTime}>{activity.time}</ThemedText>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    color: '#45B7D1',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 20,
  },
  activitiesList: {
    gap: 0,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});