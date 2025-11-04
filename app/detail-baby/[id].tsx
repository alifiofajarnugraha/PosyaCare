import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { DetailCard, DetailContainer, DetailField, StatusBadge } from '@/components/detail-item';
import { GrowthChart } from '@/components/growth-chart';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AppTheme } from '@/constants/AppTheme';
import { BabyData, BabyService, WeighingRecord, WeighingService } from '@/services/dataService';

export default function BabyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [baby, setBaby] = useState<BabyData | null>(null);
  const [weighingRecords, setWeighingRecords] = useState<WeighingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBabyData();
  }, [id]);

  useFocusEffect(
    React.useCallback(() => {
      loadWeighingRecords();
    }, [id])
  );

  const loadBabyData = async () => {
    try {
      const babies = await BabyService.getBabies();
      const foundBaby = babies.find(b => b.id === id);
      setBaby(foundBaby || null);
    } catch (error) {
      console.error('Error loading baby data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadWeighingRecords = async () => {
    try {
      const records = await WeighingService.getWeighingRecordsByBabyId(id!);
      setWeighingRecords(records);
    } catch (error) {
      console.error('Error loading weighing records:', error);
    }
  };

  const handleAddWeighing = () => {
    router.push(`/add-weighing/${id}`);
  };

  const handleEdit = () => {
    if (Platform.OS === 'web') {
      const confirmEdit = window.confirm(`Edit data bayi "${baby?.namaLengkap}"?`);
      if (confirmEdit) {
        router.push(`/edit-baby/${id}`);
      }
    } else {
      Alert.alert(
        'Edit Data',
        `Edit data bayi "${baby?.namaLengkap}"?`,
        [
          { text: 'Batal', style: 'cancel' },
          {
            text: 'Edit',
            onPress: () => {
              router.push(`/edit-baby/${id}`);
            }
          }
        ],
        { cancelable: true }
      );
    }
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      const confirmDelete = window.confirm(
        `Apakah Anda yakin ingin menghapus data bayi "${baby?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`
      );
      
      if (confirmDelete) {
        deleteData();
      }
    } else {
      Alert.alert(
        'Hapus Data',
        `Apakah Anda yakin ingin menghapus data bayi "${baby?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`,
        [
          { 
            text: 'Batal', 
            style: 'cancel' 
          },
          {
            text: 'Hapus',
            style: 'destructive',
            onPress: deleteData
          }
        ],
        { cancelable: true }
      );
    }
  };

  const deleteData = async () => {
    try {
      await BabyService.deleteBaby(id!);
      
      // Show success notification
      if (Platform.OS === 'web') {
        alert(`Berhasil! Data bayi "${baby?.namaLengkap}" berhasil dihapus dari sistem.`);
        router.back();
        setTimeout(() => {
          router.push('/(tabs)/explore');
        }, 100);
      } else {
        Alert.alert(
          'Berhasil',
          `Data bayi "${baby?.namaLengkap}" berhasil dihapus dari sistem.`,
          [
            {
              text: 'OK',
              onPress: () => {
                router.back();
                setTimeout(() => {
                  router.push('/(tabs)/explore');
                }, 200);
              }
            }
          ],
          { cancelable: false }
        );
      }
    } catch (error) {
      console.error('Delete error:', error);
      if (Platform.OS === 'web') {
        alert('Error: Gagal menghapus data. Silakan coba lagi.');
      } else {
        Alert.alert(
          'Error', 
          'Gagal menghapus data. Silakan coba lagi.',
          [{ text: 'OK' }],
          { cancelable: false }
        );
      }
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

  const calculateAge = (birthDate: string) => {
    const birth = new Date(birthDate.split('/').reverse().join('-')); // Convert DD/MM/YYYY to YYYY-MM-DD
    const today = new Date();
    const ageInMonths = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    
    if (ageInMonths < 12) {
      return `${ageInMonths} bulan`;
    } else {
      const years = Math.floor(ageInMonths / 12);
      const months = ageInMonths % 12;
      return months > 0 ? `${years} tahun ${months} bulan` : `${years} tahun`;
    }
  };

  if (loading) {
    return (
      <DetailContainer>
        <ThemedView style={styles.loading}>
          <ThemedText>Memuat data...</ThemedText>
        </ThemedView>
      </DetailContainer>
    );
  }

  if (!baby) {
    return (
      <DetailContainer>
        <ThemedView style={styles.loading}>
          <ThemedText>Data tidak ditemukan</ThemedText>
        </ThemedView>
      </DetailContainer>
    );
  }

  return (
    <DetailContainer>
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Detail Data Bayi
        </ThemedText>
        <ThemedView style={[styles.headerButtons, { backgroundColor: 'transparent' }]}>
          <TouchableOpacity onPress={handleEdit} style={[styles.editButton, { backgroundColor: AppTheme.colors.secondary }]}>
            <ThemedText style={styles.editButtonText}>Edit</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={[styles.deleteButton, { backgroundColor: '#ff4444' }]}>
            <ThemedText style={styles.deleteButtonText}>Hapus</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card with Baby Info */}
        <LinearGradient
          colors={[AppTheme.colors.primary, '#6B46C1']}
          style={styles.heroCard}
        >
          <Text style={styles.heroTitle}>
            {baby.namaLengkap}
          </Text>
          <Text style={styles.heroSubtitle}>
            {baby.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'} • {calculateAge(baby.tanggalLahir)}
          </Text>
          <StatusBadge 
            status="Aktif" 
            type="success"
          />
        </LinearGradient>

        {/* Data Pribadi */}
        <DetailCard title="Data Pribadi Bayi">
          <DetailField label="Nama Lengkap" value={baby.namaLengkap} />
          <DetailField label="Jenis Kelamin" value={baby.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'} />
          <DetailField label="Tempat Lahir" value={baby.tempatLahir} />
          <DetailField label="Tanggal Lahir" value={baby.tanggalLahir} />
          <DetailField label="Usia Saat Ini" value={calculateAge(baby.tanggalLahir)} />
          <DetailField label="Golongan Darah" value={baby.golonganDarah || 'Belum diketahui'} />
          <DetailField label="Berat Lahir" value={`${baby.beratLahir} kg`} />
          <DetailField label="Panjang Lahir" value={`${baby.panjangLahir} cm`} />
        </DetailCard>

        {/* Data Orang Tua */}
        <DetailCard title="Data Orang Tua">
          <DetailField label="Nama Ayah" value={baby.namaAyah || 'Tidak diisi'} />
          <DetailField label="Nama Ibu" value={baby.namaIbu} />
        </DetailCard>

        {/* Alamat */}
        <DetailCard title="Alamat">
          <DetailField label="Alamat" value={baby.alamat} />
          <DetailField label="RT/RW" value={`${baby.rt || '-'}/${baby.rw || '-'}`} />
          <DetailField label="Kelurahan" value={baby.kelurahan || 'Tidak diisi'} />
          <DetailField label="Kecamatan" value={baby.kecamatan || 'Tidak diisi'} />
        </DetailCard>

        {/* Data Tambahan */}
        <DetailCard title="Data Tambahan">
          <DetailField label="No. Kartu Keluarga" value={baby.noKartuKeluarga || 'Tidak diisi'} />
          <DetailField label="Catatan" value={baby.catatan || 'Tidak ada catatan'} />
        </DetailCard>

        {/* Riwayat Timbangan */}
        <DetailCard title="Riwayat Timbangan">
          <ThemedView style={[styles.sectionHeader, { backgroundColor: 'transparent' }]}>
            <TouchableOpacity onPress={handleAddWeighing} style={[styles.addWeighingButton, { backgroundColor: AppTheme.colors.primary }]}>
              <IconSymbol name="plus" size={16} color="#fff" />
              <ThemedText style={styles.addWeighingButtonText}>Tambah Timbangan</ThemedText>
            </TouchableOpacity>
          </ThemedView>
          
          {weighingRecords.length > 0 ? (
            <ThemedView style={[styles.weighingList, { backgroundColor: 'transparent' }]}>
              {weighingRecords.slice(0, 3).map((record, index) => (
                <ThemedView key={record.id} style={[styles.weighingItem, { backgroundColor: AppTheme.colors.surface }, index === weighingRecords.slice(0, 3).length - 1 && styles.weighingItemLast]}>
                  <ThemedView style={[styles.weighingHeader, { backgroundColor: 'transparent' }]}>
                    <ThemedText style={styles.weighingDate}>
                      {formatDate(record.tanggalTimbang)}
                    </ThemedText>
                    <ThemedText style={styles.weighingPetugas}>
                      Petugas: {record.petugas}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={[styles.weighingData, { backgroundColor: 'transparent' }]}>
                    <ThemedView style={[styles.weighingDataItem, { backgroundColor: 'transparent' }]}>
                      <ThemedText style={styles.weighingDataLabel}>Berat Badan</ThemedText>
                      <ThemedText style={styles.weighingDataValue}>{record.beratBadan} kg</ThemedText>
                    </ThemedView>
                    <ThemedView style={[styles.weighingDataItem, { backgroundColor: 'transparent' }]}>
                      <ThemedText style={styles.weighingDataLabel}>Tinggi Badan</ThemedText>
                      <ThemedText style={styles.weighingDataValue}>{record.tinggiBadan} cm</ThemedText>
                    </ThemedView>
                    <ThemedView style={[styles.weighingDataItem, { backgroundColor: 'transparent' }]}>
                      <ThemedText style={styles.weighingDataLabel}>Lingkar Kepala</ThemedText>
                      <ThemedText style={styles.weighingDataValue}>{record.lingkarKepala} cm</ThemedText>
                    </ThemedView>
                  </ThemedView>
                  {record.catatan && (
                    <ThemedText style={styles.weighingNote}>
                      Catatan: {record.catatan}
                    </ThemedText>
                  )}
                </ThemedView>
              ))}
              {weighingRecords.length > 3 && (
                <TouchableOpacity style={styles.seeMoreButton} onPress={() => router.push(`/weighing-history/${id}`)}>
                  <ThemedText style={styles.seeMoreButtonText}>
                    Lihat {weighingRecords.length - 3} riwayat lainnya →
                  </ThemedText>
                </TouchableOpacity>
              )}
            </ThemedView>
          ) : (
            <ThemedView style={styles.emptyWeighing}>
              <IconSymbol name="chart.line.uptrend.xyaxis" size={48} color="#ccc" />
              <ThemedText style={styles.emptyWeighingText}>
                Belum ada data timbangan
              </ThemedText>
              <ThemedText style={styles.emptyWeighingSubtext}>
                Tap "Tambah" untuk mulai mencatat pertumbuhan bayi
              </ThemedText>
            </ThemedView>
          )}
        </DetailCard>

        {/* Grafik Pertumbuhan */}
        {weighingRecords.length >= 2 && (
          <DetailCard title="Grafik Pertumbuhan">
            <GrowthChart
              records={weighingRecords}
              metric="beratBadan"
              title="Pertumbuhan Berat Badan"
              unit="kg"
              color={AppTheme.colors.primary}
            />
            
            <GrowthChart
              records={weighingRecords}
              metric="tinggiBadan"
              title="Pertumbuhan Tinggi Badan"
              unit="cm"
              color={AppTheme.colors.secondary}
            />
          </DetailCard>
        )}

        {/* Info Sistem */}
        <DetailCard title="Informasi Sistem">
          <DetailField label="Ditambahkan" value={formatDate(baby.createdAt)} />
          <DetailField label="Terakhir Diubah" value={formatDate(baby.updatedAt)} />
        </DetailCard>

        <ThemedView style={styles.bottomSpacing} />
      </ScrollView>
    </DetailContainer>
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
    backgroundColor: AppTheme.colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    color: AppTheme.colors.surface,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: AppTheme.colors.secondary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  editButtonText: {
    color: AppTheme.colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  deleteButtonText: {
    color: AppTheme.colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  heroCard: {
    margin: AppTheme.spacing.lg,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppTheme.colors.surface,
    marginBottom: AppTheme.spacing.sm,
  },
  heroSubtitle: {
    fontSize: 16,
    color: AppTheme.colors.surface,
    marginBottom: AppTheme.spacing.md,
  },
  content: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: AppTheme.colors.primary,
  },
  addWeighingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppTheme.colors.primary,
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.sm,
    borderRadius: AppTheme.borderRadius.md,
    gap: 4,
  },
  addWeighingButtonText: {
    color: AppTheme.colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  weighingList: {
    gap: 12,
  },
  weighingItem: {
    backgroundColor: AppTheme.colors.surfaceSecondary,
    padding: 16,
    borderRadius: AppTheme.borderRadius.md,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  weighingItemLast: {
    borderBottomWidth: 0,
  },
  weighingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  weighingDate: {
    fontSize: 16,
    fontWeight: '600',
    color: AppTheme.colors.textPrimary,
  },
  weighingPetugas: {
    fontSize: 12,
    color: AppTheme.colors.textSecondary,
    fontStyle: 'italic',
  },
  weighingData: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  weighingDataItem: {
    alignItems: 'center',
  },
  weighingDataLabel: {
    fontSize: 12,
    color: AppTheme.colors.textSecondary,
    marginBottom: 4,
  },
  weighingDataValue: {
    fontSize: 14,
    fontWeight: '600',
    color: AppTheme.colors.primary,
  },
  weighingNote: {
    fontSize: 14,
    color: AppTheme.colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
    backgroundColor: AppTheme.colors.surface,
    padding: 8,
    borderRadius: 6,
  },
  seeMoreButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  seeMoreButtonText: {
    color: AppTheme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyWeighing: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  emptyWeighingText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppTheme.colors.textSecondary,
    marginTop: 12,
    marginBottom: 4,
  },
  emptyWeighingSubtext: {
    fontSize: 14,
    color: AppTheme.colors.textTertiary,
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 32,
  },
});