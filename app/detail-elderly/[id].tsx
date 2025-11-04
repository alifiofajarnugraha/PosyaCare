import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { DetailCard, DetailField } from '../../components/detail-item';
import { FormContainer } from '../../components/form-components';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { AppTheme } from '../../constants/AppTheme';
import { ElderlyData, ElderlyService } from '../../services/dataService';

export default function ElderlyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [elderly, setElderly] = useState<ElderlyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadElderlyData();
  }, [id]);

  const loadElderlyData = async () => {
    try {
      const elderlies = await ElderlyService.getElderlies();
      const foundElderly = elderlies.find(e => e.id === id);
      setElderly(foundElderly || null);
    } catch (error) {
      console.error('Error loading elderly data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    if (Platform.OS === 'web') {
      const confirmEdit = window.confirm(`Edit data lansia "${elderly?.namaLengkap}"?`);
      if (confirmEdit) {
        router.push(`/edit-elderly/${id}`);
      }
    } else {
      Alert.alert(
        'Edit Data',
        `Edit data lansia "${elderly?.namaLengkap}"?`,
        [
          { text: 'Batal', style: 'cancel' },
          {
            text: 'Edit',
            onPress: () => {
              router.push(`/edit-elderly/${id}`);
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
        `Apakah Anda yakin ingin menghapus data lansia "${elderly?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`
      );
      
      if (confirmDelete) {
        deleteData();
      }
    } else {
      Alert.alert(
        'Hapus Data',
        `Apakah Anda yakin ingin menghapus data lansia "${elderly?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`,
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
      await ElderlyService.deleteElderly(id!);
      
      // Show success notification
      if (Platform.OS === 'web') {
        alert(`Berhasil! Data lansia "${elderly?.namaLengkap}" berhasil dihapus dari sistem.`);
        router.back();
        setTimeout(() => {
          router.push('/(tabs)/explore');
        }, 100);
      } else {
        Alert.alert(
          'Berhasil',
          `Data lansia "${elderly?.namaLengkap}" berhasil dihapus dari sistem.`,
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

  const getHubunganKeluargaText = (hubungan: string) => {
    const mapping = {
      'anak': 'Anak',
      'menantu': 'Menantu',
      'cucu': 'Cucu',
      'saudara': 'Saudara',
      'tetangga': 'Tetangga',
      'lainnya': 'Lainnya'
    };
    return mapping[hubungan as keyof typeof mapping] || hubungan;
  };

  if (loading) {
    return (
      <FormContainer>
        <ThemedView style={styles.loading}>
          <ThemedText>Memuat data...</ThemedText>
        </ThemedView>
      </FormContainer>
    );
  }

  if (!elderly) {
    return (
      <FormContainer>
        <ThemedView style={styles.loading}>
          <ThemedText>Data tidak ditemukan</ThemedText>
        </ThemedView>
      </FormContainer>
    );
  }

  return (
    <FormContainer>
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Detail Data Lansia
        </ThemedText>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
            <ThemedText style={styles.editButtonText}>Edit</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
            <ThemedText style={styles.deleteButtonText}>Hapus</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[AppTheme.colors.elderlyGradient, AppTheme.colors.elderly]}
          style={styles.heroCard}
        >
          <IconSymbol name="figure.walk" size={48} color={AppTheme.colors.surface} />
          <Text style={styles.heroTitle}>{elderly.namaLengkap}</Text>
          <Text style={styles.heroSubtitle}>
            {`${elderly.umur} tahun • ${elderly.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}`}
          </Text>
        </LinearGradient>

        <DetailCard title="Data Pribadi">
          <DetailField label="Nama Lengkap" value={elderly.namaLengkap} />
          <DetailField label="Jenis Kelamin" value={elderly.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'} />
          <DetailField label="Umur" value={`${elderly.umur} tahun`} />
          <DetailField label="Tanggal Lahir" value={elderly.tanggalLahir} />
          <DetailField label="Golongan Darah" value={elderly.golonganDarah || 'Belum diketahui'} />
        </DetailCard>

        <DetailCard title="Alamat">
          <DetailField label="Alamat" value={elderly.alamat} />
          <DetailField label="RT/RW" value={`${elderly.rt || '-'}/${elderly.rw || '-'}`} />
          <DetailField label="Kelurahan" value={elderly.kelurahan || 'Tidak diisi'} />
          <DetailField label="Kecamatan" value={elderly.kecamatan || 'Tidak diisi'} />
        </DetailCard>

        <DetailCard title="Data Kesehatan">
          <DetailField label="Riwayat Penyakit" value={elderly.riwayatPenyakit || 'Tidak ada riwayat penyakit'} />
          <DetailField label="Kondisi Kesehatan Saat Ini" value={elderly.kondisiKesehatanSaatIni || 'Tidak diisi'} />
        </DetailCard>

        <DetailCard title="Kontak Keluarga">
          <DetailField label="Nama Kontak Keluarga" value={elderly.namaKontakKeluarga} />
          <DetailField label="Nomor Kontak" value={elderly.nomorKontakKeluarga} />
          <DetailField
            label="Hubungan dengan Lansia"
            value={getHubunganKeluargaText(elderly.hubunganKeluarga) || 'Tidak diisi'}
          />
        </DetailCard>

        <DetailCard title="Data Tambahan">
          <DetailField label="Catatan Tambahan" value={elderly.catatanTambahan || 'Tidak ada catatan'} />
        </DetailCard>

        <DetailCard title="Informasi Sistem">
          <DetailField label="Ditambahkan" value={formatDate(elderly.createdAt)} />
          <DetailField label="Terakhir Diubah" value={formatDate(elderly.updatedAt)} />
        </DetailCard>

  <View style={styles.bottomSpacing} />
      </ScrollView>
    </FormContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
    backgroundColor: AppTheme.colors.surface,
  },
  backButton: {
    padding: AppTheme.spacing.sm,
    borderRadius: AppTheme.borderRadius.full,
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: AppTheme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: AppTheme.colors.secondary,
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.xs,
    borderRadius: AppTheme.borderRadius.full,
    marginRight: AppTheme.spacing.sm,
  },
  editButtonText: {
    color: AppTheme.colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: AppTheme.colors.error,
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.xs,
    borderRadius: AppTheme.borderRadius.full,
  },
  deleteButtonText: {
    color: AppTheme.colors.surface,
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    marginHorizontal: AppTheme.spacing.lg,
    marginTop: AppTheme.spacing.xl,
    marginBottom: AppTheme.spacing.lg,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    alignItems: 'center',
    ...AppTheme.shadows.lg,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: AppTheme.colors.surface,
    marginBottom: AppTheme.spacing.xs,
  },
  heroSubtitle: {
    fontSize: 16,
    color: AppTheme.colors.surface,
    opacity: 0.9,
  },
  bottomSpacing: {
    height: AppTheme.spacing.xxxl,
  },
});