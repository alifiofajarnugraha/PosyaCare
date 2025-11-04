import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FormContainer } from '../../components/form-components';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { AppTheme } from '../../constants/AppTheme';
import { PregnantMotherData, PregnantMotherService } from '../../services/dataService';

// Detail Card Component
interface DetailCardProps {
  title: string;
  children: React.ReactNode;
}

function DetailCard({ title, children }: DetailCardProps) {
  return (
    <View style={styles.detailCard}>
      <ThemedText style={styles.cardTitle}>{title}</ThemedText>
      {children}
    </View>
  );
}

// Detail Field Component  
interface DetailFieldProps {
  label: string;
  value: string;
}

function DetailField({ label, value }: DetailFieldProps) {
  return (
    <View style={styles.fieldContainer}>
      <ThemedText style={styles.fieldLabel}>{label}</ThemedText>
      <ThemedText style={styles.fieldValue}>{value}</ThemedText>
    </View>
  );
}

export default function PregnantMotherDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [mother, setMother] = useState<PregnantMotherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMotherData();
  }, [id]);

  const loadMotherData = async () => {
    try {
      const mothers = await PregnantMotherService.getPregnantMothers();
      const foundMother = mothers.find(m => m.id === id);
      setMother(foundMother || null);
    } catch (error) {
      console.error('Error loading pregnant mother data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    if (Platform.OS === 'web') {
      const confirmEdit = window.confirm(`Edit data ibu hamil "${mother?.namaLengkap}"?`);
      if (confirmEdit) {
        router.push(`/edit-pregnant-mother/${id}`);
      }
    } else {
      Alert.alert(
        'Edit Data',
        `Edit data ibu hamil "${mother?.namaLengkap}"?`,
        [
          { text: 'Batal', style: 'cancel' },
          {
            text: 'Edit',
            onPress: () => {
              router.push(`/edit-pregnant-mother/${id}`);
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
        `Apakah Anda yakin ingin menghapus data ibu hamil "${mother?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`
      );
      
      if (confirmDelete) {
        deleteData();
      }
    } else {
      Alert.alert(
        'Hapus Data',
        `Apakah Anda yakin ingin menghapus data ibu hamil "${mother?.namaLengkap}"?\n\nTindakan ini tidak dapat dibatalkan.`,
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
      await PregnantMotherService.deletePregnantMother(id!);
      
      // Show success notification
      if (Platform.OS === 'web') {
        alert(`Berhasil! Data ibu hamil "${mother?.namaLengkap}" berhasil dihapus dari sistem.`);
        router.back();
        setTimeout(() => {
          router.push('/(tabs)/explore');
        }, 100);
      } else {
        Alert.alert(
          'Berhasil',
          `Data ibu hamil "${mother?.namaLengkap}" berhasil dihapus dari sistem.`,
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

  const calculateDueDate = (perkiraanLahir: string) => {
    const dueDate = new Date(perkiraanLahir.split('/').reverse().join('-'));
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) {
      return `${diffDays} hari lagi`;
    } else if (diffDays === 0) {
      return 'Hari ini';
    } else {
      return `${Math.abs(diffDays)} hari yang lalu`;
    }
  };

  const getRiwayatKehamilanText = (riwayat: string) => {
    const mapping = {
      'normal': 'Normal',
      'caesar': 'Operasi Caesar',
      'keguguran': 'Keguguran',
      'pertama': 'Kehamilan Pertama'
    };
    return mapping[riwayat as keyof typeof mapping] || riwayat;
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

  if (!mother) {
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
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Detail Ibu Hamil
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
        {/* Header Card with Mother Info */}
        <LinearGradient
          colors={[AppTheme.colors.pregnantGradient, AppTheme.colors.pregnant]}
          style={styles.heroCard}
        >
          <IconSymbol name="person.crop.circle.badge.plus" size={48} color="#fff" />
          <Text style={styles.heroTitle}>{mother.namaLengkap}</Text>
          <Text style={styles.heroSubtitle}>Usia Kehamilan: {mother.usiaKehamilan} minggu</Text>
        </LinearGradient>
        {/* Data Pribadi */}
        <DetailCard title="Data Pribadi">
          <DetailField label="Nama Lengkap" value={mother.namaLengkap} />
          <DetailField label="Umur" value={`${mother.umur} tahun`} />
          <DetailField label="Nama Suami" value={mother.namaSuami || 'Tidak diisi'} />
          <DetailField label="Golongan Darah" value={mother.golonganDarah || 'Belum diketahui'} />
        </DetailCard>

        {/* Alamat */}
        <DetailCard title="Alamat">
          <DetailField label="Alamat" value={mother.alamat} />
          <DetailField label="RT/RW" value={`${mother.rt || '-'}/${mother.rw || '-'}`} />
          <DetailField label="Kelurahan" value={mother.kelurahan || 'Tidak diisi'} />
          <DetailField label="Kecamatan" value={mother.kecamatan || 'Tidak diisi'} />
        </DetailCard>

        {/* Data Kehamilan */}
        <DetailCard title="Data Kehamilan">
          <DetailField label="Usia Kehamilan" value={`${mother.usiaKehamilan} minggu`} />
          <DetailField label="Perkiraan Tanggal Melahirkan" value={mother.perkiraanLahir} />
          <DetailField label="Waktu Menunggu" value={calculateDueDate(mother.perkiraanLahir)} />
          <DetailField label="Jumlah Anak Sebelumnya" value={mother.jumlahAnakSebelumnya || '0'} />
          <DetailField 
            label="Riwayat Kehamilan Sebelumnya" 
            value={getRiwayatKehamilanText(mother.riwayatKehamilanSebelumnya)} 
          />
        </DetailCard>

        {/* Data Kesehatan */}
        <DetailCard title="Data Kesehatan">
          <DetailField 
            label="Kondisi Kesehatan Saat Ini" 
            value={mother.kondisiKesehatanSaatIni || 'Tidak diisi'} 
          />
          <DetailField 
            label="Catatan Tambahan" 
            value={mother.catatanTambahan || 'Tidak ada catatan'} 
          />
        </DetailCard>

        {/* Info Sistem */}
        <DetailCard title="Informasi Sistem">
          <DetailField label="Ditambahkan" value={formatDate(mother.createdAt)} />
          <DetailField label="Terakhir Diubah" value={formatDate(mother.updatedAt)} />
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
  },
  editButton: {
    backgroundColor: AppTheme.colors.secondary,
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.sm,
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
    paddingVertical: AppTheme.spacing.sm,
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
  detailCard: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    marginHorizontal: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.lg,
    ...AppTheme.shadows.md,
    borderWidth: 1,
    borderColor: AppTheme.colors.border,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: AppTheme.spacing.md,
    color: AppTheme.colors.pregnant,
  },
  fieldContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: AppTheme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  fieldLabel: {
    fontSize: 14,
    color: AppTheme.colors.textSecondary,
    flex: 1,
    marginRight: AppTheme.spacing.md,
  },
  fieldValue: {
    fontSize: 14,
    color: AppTheme.colors.textPrimary,
    flex: 1,
    textAlign: 'right',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: AppTheme.spacing.xxxl,
  },
});