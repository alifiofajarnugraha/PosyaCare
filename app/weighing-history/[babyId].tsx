import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BabyService, WeighingService, WeighingRecord } from '@/services/dataService';

export default function WeighingHistoryScreen() {
  const { babyId } = useLocalSearchParams<{ babyId: string }>();
  const [babyName, setBabyName] = useState<string>('');
  const [weighingRecords, setWeighingRecords] = useState<WeighingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [babyId]);

  const loadData = async () => {
    try {
      // Load baby name
      const babies = await BabyService.getBabies();
      const baby = babies.find(b => b.id === babyId);
      if (baby) {
        setBabyName(baby.namaLengkap);
      }

      // Load weighing records
      const records = await WeighingService.getWeighingRecordsByBabyId(babyId!);
      setWeighingRecords(records);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleAddWeighing = () => {
    router.push(`/add-weighing/${babyId}`);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.loading}>
          <ThemedText>Memuat data...</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color="#FF6B6B" />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Riwayat Timbangan
        </ThemedText>
        <TouchableOpacity onPress={handleAddWeighing} style={styles.addButton}>
          <IconSymbol name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Baby Info */}
        <ThemedView style={styles.babyInfo}>
          <ThemedText style={styles.babyLabel}>Riwayat timbangan untuk:</ThemedText>
          <ThemedText style={styles.babyName}>{babyName}</ThemedText>
          <ThemedText style={styles.recordCount}>
            {weighingRecords.length} pencatatan timbangan
          </ThemedText>
        </ThemedView>

        {/* Weighing Records */}
        {weighingRecords.length > 0 ? (
          <ThemedView style={styles.recordsList}>
            {weighingRecords.map((record, index) => (
              <ThemedView key={record.id} style={[
                styles.recordItem, 
                index === weighingRecords.length - 1 && styles.recordItemLast
              ]}>
                <ThemedView style={styles.recordHeader}>
                  <ThemedText style={styles.recordDate}>
                    {formatDate(record.tanggalTimbang)}
                  </ThemedText>
                  <ThemedText style={styles.recordPetugas}>
                    oleh {record.petugas}
                  </ThemedText>
                </ThemedView>
                
                <ThemedView style={styles.recordData}>
                  <ThemedView style={styles.dataItem}>
                    <IconSymbol name="scalemass" size={16} color="#FF6B6B" />
                    <ThemedView style={styles.dataText}>
                      <ThemedText style={styles.dataLabel}>Berat Badan</ThemedText>
                      <ThemedText style={styles.dataValue}>{record.beratBadan} kg</ThemedText>
                    </ThemedView>
                  </ThemedView>
                  
                  <ThemedView style={styles.dataItem}>
                    <IconSymbol name="ruler" size={16} color="#FF6B6B" />
                    <ThemedView style={styles.dataText}>
                      <ThemedText style={styles.dataLabel}>Tinggi Badan</ThemedText>
                      <ThemedText style={styles.dataValue}>{record.tinggiBadan} cm</ThemedText>
                    </ThemedView>
                  </ThemedView>
                  
                  <ThemedView style={styles.dataItem}>
                    <IconSymbol name="circle" size={16} color="#FF6B6B" />
                    <ThemedView style={styles.dataText}>
                      <ThemedText style={styles.dataLabel}>Lingkar Kepala</ThemedText>
                      <ThemedText style={styles.dataValue}>{record.lingkarKepala} cm</ThemedText>
                    </ThemedView>
                  </ThemedView>
                </ThemedView>
                
                {record.catatan && (
                  <ThemedView style={styles.recordNote}>
                    <IconSymbol name="note.text" size={14} color="#666" />
                    <ThemedText style={styles.recordNoteText}>
                      {record.catatan}
                    </ThemedText>
                  </ThemedView>
                )}
              </ThemedView>
            ))}
          </ThemedView>
        ) : (
          <ThemedView style={styles.emptyState}>
            <IconSymbol name="chart.line.uptrend.xyaxis" size={64} color="#ccc" />
            <ThemedText style={styles.emptyTitle}>
              Belum ada data timbangan
            </ThemedText>
            <ThemedText style={styles.emptySubtitle}>
              Mulai mencatat pertumbuhan bayi dengan menambahkan data timbangan pertama
            </ThemedText>
            <TouchableOpacity style={styles.emptyButton} onPress={handleAddWeighing}>
              <IconSymbol name="plus" size={16} color="#fff" />
              <ThemedText style={styles.emptyButtonText}>Tambah Timbangan</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        )}

        <ThemedView style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: '#FF6B6B',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  babyInfo: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    alignItems: 'center',
  },
  babyLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  babyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  recordCount: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '500',
  },
  recordsList: {
    marginTop: 20,
  },
  recordItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recordItemLast: {
    marginBottom: 0,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  recordDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  recordPetugas: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  recordData: {
    gap: 12,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dataText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dataLabel: {
    fontSize: 14,
    color: '#666',
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  recordNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  recordNoteText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    lineHeight: 18,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  bottomSpacing: {
    height: 32,
  },
});