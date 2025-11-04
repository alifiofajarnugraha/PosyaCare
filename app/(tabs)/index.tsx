import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassmorphismCard } from '@/components/glassmorphism-card';
import { PieChart } from '@/components/pie-chart';
import { PosyanduSlider } from '@/components/posyandu-slider';
import { QuickAction } from '@/components/quick-action';
import { RecentActivities } from '@/components/recent-activities';
import { ThemedText } from '@/components/themed-text';
import { BabyService, ElderlyService, PregnantMotherService, StatsService } from '@/services/dataService';

const { width } = Dimensions.get('window');

// Consistent color palette
const Colors = {
  // Background colors
  background: '#f8fafc',
  surface: '#ffffff',
  surfaceSecondary: '#f1f5f9',
  
  // Text colors
  textPrimary: '#0f172a',
  textSecondary: '#475569',
  textTertiary: '#64748b',
  
  // Brand colors
  primary: '#3b82f6',
  secondary: '#10b981',
  accent: '#f59e0b',
  
  // Data visualization colors - soft pastels
  baby: '#ff8a80',        // Soft coral pink
  pregnant: '#81c784',    // Soft green
  elderly: '#64b5f6',     // Soft blue
  
  // Gradient colors - lighter versions
  babyGradient: '#ffcdd2',    // Very light coral
  pregnantGradient: '#c8e6c9', // Very light green
  elderlyGradient: '#bbdefb',   // Very light blue
  
  // UI colors
  border: '#e2e8f0',
  shadow: '#64748b',
};

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    babies: 0,
    pregnantMothers: 0,
    elderlies: 0,
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const dashboardData = {
    bayi: { count: stats.babies, color: Colors.baby, gradient: Colors.babyGradient },
    ibuHamil: { count: stats.pregnantMothers, color: Colors.pregnant, gradient: Colors.pregnantGradient },
    lansia: { count: stats.elderlies, color: Colors.elderly, gradient: Colors.elderlyGradient },
  };

  const total = stats.babies + stats.pregnantMothers + stats.elderlies;

  const chartData = [
    {
      label: 'Bayi/Balita',
      value: stats.babies,
      color: Colors.baby,
      percentage: total > 0 ? (stats.babies / total) * 100 : 0
    },
    {
      label: 'Ibu Hamil',
      value: stats.pregnantMothers,
      color: Colors.pregnant,
      percentage: total > 0 ? (stats.pregnantMothers / total) * 100 : 0
    },
    {
      label: 'Lansia',
      value: stats.elderlies,
      color: Colors.elderly,
      percentage: total > 0 ? (stats.elderlies / total) * 100 : 0
    }
  ];

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const newStats = await StatsService.getStats();
      setStats(newStats);
      await loadRecentActivities();
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadRecentActivities = async () => {
    try {
      const [babies, pregnantMothers, elderlies] = await Promise.all([
        BabyService.getBabies(),
        PregnantMotherService.getPregnantMothers(),
        ElderlyService.getElderlies(),
      ]);

      const activities: any[] = [];

      babies.slice(0, 2).forEach(baby => {
        activities.push({
          id: `baby-${baby.id}`,
          type: 'baby',
          title: `Data bayi ditambahkan`,
          subtitle: `${baby.namaLengkap} - ${baby.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}`,
          time: formatTimeAgo(baby.createdAt),
          icon: 'figure.child',
          color: '#FF6B6B'
        });
      });

      pregnantMothers.slice(0, 2).forEach(mother => {
        activities.push({
          id: `pregnant-${mother.id}`,
          type: 'pregnant',
          title: `Data ibu hamil ditambahkan`,
          subtitle: `${mother.namaLengkap} - Usia kehamilan ${mother.usiaKehamilan}`,
          time: formatTimeAgo(mother.createdAt),
          icon: 'figure.walk',
          color: '#4ECDC4'
        });
      });

      elderlies.slice(0, 2).forEach(elderly => {
        activities.push({
          id: `elderly-${elderly.id}`,
          type: 'elderly',
          title: `Data lansia ditambahkan`,
          subtitle: `${elderly.namaLengkap} - ${elderly.umur} tahun`,
          time: formatTimeAgo(elderly.createdAt),
          icon: 'figure.seated.side',
          color: '#45B7D1'
        });
      });

      activities.sort((a, b) => Math.random() - 0.5);
      setRecentActivities(activities.slice(0, 5));
    } catch (error) {
      console.error('Error loading recent activities:', error);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      
      if (diffInMinutes < 1) return 'Baru saja';
      if (diffInMinutes < 60) return `${diffInMinutes} menit lalu`;
      if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} jam lalu`;
      return `${Math.floor(diffInMinutes / 1440)} hari lalu`;
    } catch {
      return 'Baru saja';
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadStats();
    }, [])
  );

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'Bayi':
        router.push('/add-baby');
        break;
      case 'Ibu Hamil':
        router.push('/add-pregnant-mother');
        break;
      case 'Lansia':
        router.push('/add-elderly');
        break;
      default:
        Alert.alert('Quick Action', `Add new ${action}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Clean Background */}
      <LinearGradient
        colors={[Colors.background, Colors.surfaceSecondary]}
        style={styles.backgroundGradient}
      />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Clean Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Dashboard
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Sistem Informasi Posyandu
          </ThemedText>
        </View>

        {/* Posyandu Slider */}
        <View style={styles.sliderSection}>
          <View style={[styles.sliderCard, styles.whiteBackground]}>
            <PosyanduSlider autoSlide={true} slideInterval={4000} />
          </View>
        </View>

        {/* Stats Overview with Chart */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Statistik
            </ThemedText>
          </View>
          
          {isLoading ? (
            <View style={[styles.chartCard, styles.whiteBackground]}>
              <View style={styles.loadingContainer}>
                <ThemedText style={styles.loadingText}>Memuat data...</ThemedText>
              </View>
            </View>
          ) : (
            <View style={[styles.chartCard, styles.whiteBackground]}>
              <PieChart data={chartData} />
            </View>
          )}
        </View>

        {/* Data Summary Cards */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Ringkasan Data
            </ThemedText>
          </View>
          
          <View style={styles.cardsGrid}>
            <View style={styles.cardWrapper}>
              <LinearGradient
                colors={['rgba(255, 107, 107, 0.15)', 'rgba(255, 107, 107, 0.05)']}
                style={styles.statCard}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.iconCircle, { backgroundColor: 'rgba(255, 107, 107, 0.2)' }]}>
                    <ThemedText style={styles.iconEmoji}>👶</ThemedText>
                  </View>
                  <ThemedText style={styles.cardLabel}>Bayi/Balita</ThemedText>
                  <ThemedText style={styles.cardValue}>{stats.babies}</ThemedText>
                </View>
              </LinearGradient>
            </View>

            <View style={styles.cardWrapper}>
              <LinearGradient
                colors={['rgba(78, 205, 196, 0.15)', 'rgba(78, 205, 196, 0.05)']}
                style={styles.statCard}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.iconCircle, { backgroundColor: 'rgba(78, 205, 196, 0.2)' }]}>
                    <ThemedText style={styles.iconEmoji}>🤰</ThemedText>
                  </View>
                  <ThemedText style={styles.cardLabel}>Ibu Hamil</ThemedText>
                  <ThemedText style={styles.cardValue}>{stats.pregnantMothers}</ThemedText>
                </View>
              </LinearGradient>
            </View>

            <View style={styles.cardWrapper}>
              <LinearGradient
                colors={['rgba(69, 183, 209, 0.15)', 'rgba(69, 183, 209, 0.05)']}
                style={styles.statCard}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.iconCircle, { backgroundColor: 'rgba(69, 183, 209, 0.2)' }]}>
                    <ThemedText style={styles.iconEmoji}>👴</ThemedText>
                  </View>
                  <ThemedText style={styles.cardLabel}>Lansia</ThemedText>
                  <ThemedText style={styles.cardValue}>{stats.elderlies}</ThemedText>
                </View>
              </LinearGradient>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Aksi Cepat
            </ThemedText>
          </View>
          
          <View style={styles.quickActionsGrid}>
            <GlassmorphismCard style={styles.quickActionCard}>
              <QuickAction
                title="Tambah Bayi"
                iconName="plus.circle.fill"
                color="#FF6B6B"
                onPress={() => handleQuickAction('Bayi')}
                style={styles.transparentAction}
              />
            </GlassmorphismCard>
            
            <GlassmorphismCard style={styles.quickActionCard}>
              <QuickAction
                title="Ibu Hamil"
                iconName="plus.circle.fill"
                color="#4ECDC4"
                onPress={() => handleQuickAction('Ibu Hamil')}
                style={styles.transparentAction}
              />
            </GlassmorphismCard>
            
            <GlassmorphismCard style={styles.quickActionCard}>
              <QuickAction
                title="Lansia"
                iconName="plus.circle.fill"
                color="#45B7D1"
                onPress={() => handleQuickAction('Lansia')}
                style={styles.transparentAction}
              />
            </GlassmorphismCard>
          </View>
        </View>

       

        {/* Recent Activities */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Aktivitas Terbaru
            </ThemedText>
          </View>
          
          <GlassmorphismCard style={styles.contentCard}>
            <RecentActivities 
              activities={recentActivities} 
              onSeeAll={() => router.push('/(tabs)/explore')}
            />
          </GlassmorphismCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    paddingTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '400',
  },
  sliderSection: {
    marginBottom: 32,
  },
  sliderCard: {
    borderRadius: 24,
    padding: 16,
    overflow: 'hidden',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  chartCard: {
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
  },
  whiteBackground: {
    backgroundColor: '#ffffff',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  cardWrapper: {
    width: '33.333%',
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  statCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  cardContent: {
    padding: 16,
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconEmoji: {
    fontSize: 24,
  },
  cardLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginBottom: 6,
    textAlign: 'center',
    fontWeight: '500',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  transparentAction: {
    backgroundColor: 'transparent',
  },
  contentCard: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
});