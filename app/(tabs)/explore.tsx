import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { AppTheme } from '@/constants/AppTheme';
import { BabyData, BabyService, ElderlyData, ElderlyService, PregnantMotherData, PregnantMotherService } from '@/services/dataService';

export default function DataScreen() {
  const [selectedCategory, setSelectedCategory] = useState<'bayi' | 'ibuHamil' | 'lansia'>('bayi');
  const [data, setData] = useState<{
    bayi: BabyData[];
    ibuHamil: PregnantMotherData[];
    lansia: ElderlyData[];
  }>({
    bayi: [],
    ibuHamil: [],
    lansia: [],
  });

  const dataCategories = [
    { 
      key: 'bayi', 
      title: 'Bayi/Balita', 
      icon: 'baby.bottle.fill', 
      color: AppTheme.colors.baby,
      gradient: AppTheme.colors.babyGradient,
      emoji: '👶'
    },
    { 
      key: 'ibuHamil', 
      title: 'Ibu Hamil', 
      icon: 'heart.fill', 
      color: AppTheme.colors.pregnant,
      gradient: AppTheme.colors.pregnantGradient,
      emoji: '🤰'
    },
    { 
      key: 'lansia', 
      title: 'Lansia', 
      icon: 'person.3.fill', 
      color: AppTheme.colors.elderly,
      gradient: AppTheme.colors.elderlyGradient,
      emoji: '👴'
    },
  ];

  const loadData = async () => {
    try {
      const [babies, pregnantMothers, elderlies] = await Promise.all([
        BabyService.getBabies(),
        PregnantMotherService.getPregnantMothers(),
        ElderlyService.getElderlies(),
      ]);

      setData({
        bayi: babies,
        ibuHamil: pregnantMothers,
        lansia: elderlies,
      });
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const handleItemPress = (item: BabyData | PregnantMotherData | ElderlyData) => {
    switch (selectedCategory) {
      case 'bayi':
        router.push(`/detail-baby/${item.id}`);
        break;
      case 'ibuHamil':
        router.push(`/detail-pregnant-mother/${item.id}`);
        break;
      case 'lansia':
        router.push(`/detail-elderly/${item.id}`);
        break;
      default:
        Alert.alert('Detail Data', `Lihat detail untuk ${item.namaLengkap}`);
    }
  };

  const handleAddNew = () => {
    switch (selectedCategory) {
      case 'bayi':
        router.push('/add-baby');
        break;
      case 'ibuHamil':
        router.push('/add-pregnant-mother');
        break;
      case 'lansia':
        router.push('/add-elderly');
        break;
      default:
        const categoryTitle = dataCategories.find(cat => cat.key === selectedCategory)?.title;
        Alert.alert('Tambah Data', `Tambah data ${categoryTitle} baru`);
    }
  };

  const renderDataItem = (item: BabyData | PregnantMotherData | ElderlyData) => {
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID');
    };

    const currentCategory = dataCategories.find(cat => cat.key === selectedCategory);

    return (
      <TouchableOpacity 
        key={item.id} 
        style={styles.dataItem} 
        onPress={() => handleItemPress(item)}
      >
        <View style={styles.itemHeader}>
          <View style={[styles.categoryIcon, { backgroundColor: currentCategory?.gradient }]}>
            <Text style={styles.categoryEmoji}>{currentCategory?.emoji}</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.itemName}>
              {item.namaLengkap}
            </Text>
            
            {selectedCategory === 'bayi' && 'tanggalLahir' in item && (
              <Text style={styles.itemDetail}>
                Lahir: {formatDate(item.tanggalLahir)}
              </Text>
            )}
            
            {selectedCategory === 'ibuHamil' && 'umur' in item && 'usiaKehamilan' in item && (
              <Text style={styles.itemDetail}>
                Usia: {item.umur} tahun • Kehamilan: {item.usiaKehamilan} minggu
              </Text>
            )}
            
            {selectedCategory === 'lansia' && 'umur' in item && 'kondisiKesehatanSaatIni' in item && (
              <Text style={styles.itemDetail}>
                Umur: {item.umur} tahun • Kondisi: {item.kondisiKesehatanSaatIni || 'Belum diisi'}
              </Text>
            )}
            
            <Text style={styles.lastCheck}>
              Ditambahkan: {formatDate(item.createdAt)}
            </Text>
          </View>
        </View>
        
        <IconSymbol name="chevron.right" size={20} color={AppTheme.colors.textTertiary} />
      </TouchableOpacity>
    );
  };

  const selectedCategoryData = dataCategories.find(cat => cat.key === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[AppTheme.colors.background, AppTheme.colors.surfaceSecondary]}
        style={styles.backgroundGradient}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          📋 Data Posyandu
        </Text>
        <Text style={styles.headerSubtitle}>
          Kelola data warga Posyandu
        </Text>
      </View>

      {/* Category Tabs */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScrollContainer}>
          {dataCategories.map((category) => (
            <TouchableOpacity
              key={category.key}
              style={[
                styles.tab,
                selectedCategory === category.key && styles.activeTab
              ]}
              onPress={() => setSelectedCategory(category.key as any)}
            >
              <LinearGradient
                colors={selectedCategory === category.key ? 
                  [category.color, category.gradient] : 
                  [AppTheme.colors.surface, AppTheme.colors.surfaceSecondary]
                }
                style={styles.tabGradient}
              >
                <Text style={styles.tabEmoji}>{category.emoji}</Text>
                <Text style={[
                  styles.tabText,
                  { color: selectedCategory === category.key ? AppTheme.colors.surface : AppTheme.colors.textSecondary }
                ]}>
                  {category.title}
                </Text>
                <View style={[styles.tabBadge, { backgroundColor: selectedCategory === category.key ? AppTheme.colors.surface : category.color }]}>
                  <Text style={[styles.tabBadgeText, { color: selectedCategory === category.key ? category.color : AppTheme.colors.surface }]}>
                    {data[category.key as keyof typeof data].length}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Add New Button */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.addButton} onPress={handleAddNew}>
          <LinearGradient
            colors={[selectedCategoryData?.color || AppTheme.colors.primary, selectedCategoryData?.gradient || AppTheme.colors.primary]}
            style={styles.addButtonGradient}
          >
            <IconSymbol name="plus.circle.fill" size={20} color={AppTheme.colors.surface} />
            <Text style={styles.addButtonText}>
              Tambah {selectedCategoryData?.title}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Data List */}
      <ScrollView style={styles.dataContainer} contentContainerStyle={styles.dataScrollContainer}>
        {data[selectedCategory].length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>{selectedCategoryData?.emoji}</Text>
            <Text style={styles.emptyText}>
              Belum ada data {selectedCategoryData?.title}
            </Text>
            <Text style={styles.emptySubtext}>
              Tap tombol "Tambah" untuk mulai mengelola data
            </Text>
          </View>
        ) : (
          data[selectedCategory].map(renderDataItem)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
  } as const,
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as const,
  header: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.xl,
  } as const,
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: AppTheme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.xs,
  } as const,
  headerSubtitle: {
    fontSize: 16,
    color: AppTheme.colors.textSecondary,
    textAlign: 'center',
  } as const,
  tabContainer: {
    paddingVertical: AppTheme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  } as const,
  tabScrollContainer: {
    paddingHorizontal: AppTheme.spacing.lg,
  } as const,
  tab: {
    marginRight: AppTheme.spacing.md,
    borderRadius: AppTheme.borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  } as const,
  activeTab: {
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  } as const,
  tabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
    borderRadius: AppTheme.borderRadius.xl,
  } as const,
  tabEmoji: {
    fontSize: 18,
    marginRight: AppTheme.spacing.sm,
  } as const,
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  } as const,
  tabBadge: {
    minWidth: 24,
    height: 20,
    borderRadius: AppTheme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: AppTheme.spacing.sm,
  } as const,
  tabBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  } as const,
  actionContainer: {
    padding: AppTheme.spacing.lg,
  } as const,
  addButton: {
    borderRadius: AppTheme.borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  } as const,
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.xl,
  } as const,
  addButtonText: {
    color: AppTheme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: AppTheme.spacing.sm,
  } as const,
  dataContainer: {
    flex: 1,
  } as const,
  dataScrollContainer: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.xxxl,
  } as const,
  dataItem: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: AppTheme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.md,
  } as const,
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as const,
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: AppTheme.borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: AppTheme.spacing.md,
  } as const,
  categoryEmoji: {
    fontSize: 24,
  } as const,
  itemContent: {
    flex: 1,
  } as const,
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.xs,
  } as const,
  itemDetail: {
    fontSize: 14,
    color: AppTheme.colors.textSecondary,
    marginBottom: 2,
  } as const,
  lastCheck: {
    fontSize: 12,
    color: AppTheme.colors.textTertiary,
    marginTop: AppTheme.spacing.xs,
  } as const,
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: AppTheme.spacing.xl,
  } as const,
  emptyEmoji: {
    fontSize: 64,
    marginBottom: AppTheme.spacing.lg,
    opacity: 0.5,
  } as const,
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: AppTheme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.sm,
  } as const,
  emptySubtext: {
    fontSize: 14,
    color: AppTheme.colors.textTertiary,
    textAlign: 'center',
  } as const,
});
