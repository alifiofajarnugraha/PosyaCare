import { LinearGradient } from 'expo-linear-gradient';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { DetailCard, DetailContainer, DetailField, StatusBadge } from '../components/detail-item';
import { ThemedText } from '../components/themed-text';
import { ThemedView } from '../components/themed-view';
import { IconSymbol } from '../components/ui/icon-symbol';
import { AppTheme } from '../constants/AppTheme';

export default function DetailPregnantMotherScreen() {
  const { id } = useLocalSearchParams();

  // Sample pregnant mother data
  const pregnantMotherData = {
    id: id || '1',
    nama: 'Ibu Sari Dewi',
    nik: '3201234567890124',
    tempatLahir: 'Jakarta',
    tanggalLahir: '15 Mei 1990',
    umur: '33 tahun',
    jenisKelamin: 'Perempuan',
    agama: 'Islam',
    statusPerkawinan: 'Menikah',
    pekerjaan: 'Ibu Rumah Tangga',
    pendidikan: 'SMA',
    
    // Contact Information
    telepon: '081234567892',
    
    // Pregnancy Information
    hamilKe: '2',
    usiaKehamilan: '28 minggu',
    hpht: '15 Januari 2024',
    hpl: '22 Oktober 2024',
    riwayatKehamilan: '1 anak lahir normal, sehat',
    komplikasiSebelumnya: 'Tidak ada',
    
    // Husband Information
    namaSuami: 'Budi Santoso',
    pekerjaanSuami: 'Karyawan Swasta',
    teleponSuami: '081234567891',
    
    // Address
    alamat: 'Jl. Melati No. 456, RT 02/RW 03',
    kelurahan: 'Cikini',
    kecamatan: 'Menteng',
    kabupaten: 'Jakarta Pusat',
    provinsi: 'DKI Jakarta',
    kodePos: '10330',
    
    // Health Information
    golonganDarah: 'A+',
    beratBadanSebelumHamil: '55 kg',
    beratBadanSekarang: '68 kg',
    tinggiBadan: '160 cm',
    tekananDarah: '120/80 mmHg',
    lingkarLengan: '28 cm',
    
    // Medical History
    riwayatPenyakit: 'Tidak ada',
    alergiObat: 'Tidak ada',
    riwayatOperasi: 'Tidak ada',
    obatRutin: 'Asam folat, Fe',
    
    // Pregnancy Health
    keluhanSekarang: 'Mual pagi hari ringan',
    hasilPemeriksaan: 'Normal, janin sehat',
    imunisasiTT: 'TT1, TT2 lengkap',
    tabletFe: 'Rutin diminum',
    
    // Visit Information
    kunjunganTerakhir: '10 Maret 2024',
    keluhanTerakhir: 'Nyeri punggung ringan',
    tindakanTerakhir: 'Pemeriksaan rutin ANC',
    kunjunganBerikut: '10 April 2024',
    tempatPersalinan: 'RS Budi Kemuliaan',
    
    // Registration
    tanggalDaftar: '5 Februari 2024',
    terakhirUpdate: '10 Maret 2024',
  };

  const handleEdit = () => {
    Alert.alert('Edit Data', 'Fitur edit akan tersedia segera');
  };

  const handleDelete = () => {
    Alert.alert(
      'Hapus Data',
      'Apakah Anda yakin ingin menghapus data ibu hamil ini?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: () => console.log('Data deleted') }
      ]
    );
  };

  const getPregnancyStatus = () => {
    const weeks = parseInt(pregnantMotherData.usiaKehamilan);
    if (weeks >= 37) {
      return { label: 'Aterm', type: 'success' as const };
    } else if (weeks >= 28) {
      return { label: 'Trimester 3', type: 'info' as const };
    } else if (weeks >= 14) {
      return { label: 'Trimester 2', type: 'warning' as const };
    } else {
      return { label: 'Trimester 1', type: 'info' as const };
    }
  };

  const pregnancyStatus = getPregnancyStatus();

  return (
    <DetailContainer>
      <Stack.Screen 
        options={{ 
          headerShown: false
        }} 
      />
      
      {/* Modern Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Detail Data Ibu Hamil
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
        {/* Header Card with Pregnant Mother Info */}
        <LinearGradient
          colors={[AppTheme.colors.pregnant, '#66BB6A']}
          style={styles.heroCard}
        >
          <Text style={styles.heroTitle}>
            {pregnantMotherData.nama}
          </Text>
          <Text style={styles.heroSubtitle}>
            Hamil ke-{pregnantMotherData.hamilKe} • {pregnantMotherData.usiaKehamilan}
          </Text>
          <StatusBadge 
            status={pregnancyStatus.label} 
            type={pregnancyStatus.type}
          />
        </LinearGradient>

        {/* Informasi Pribadi */}
        <DetailCard title="Informasi Pribadi">
          <DetailField label="NIK" value={pregnantMotherData.nik} />
          <DetailField label="Tempat, Tanggal Lahir" value={`${pregnantMotherData.tempatLahir}, ${pregnantMotherData.tanggalLahir}`} />
          <DetailField label="Umur" value={pregnantMotherData.umur} />
          <DetailField label="Agama" value={pregnantMotherData.agama} />
          <DetailField label="Status Perkawinan" value={pregnantMotherData.statusPerkawinan} />
          <DetailField label="Pekerjaan" value={pregnantMotherData.pekerjaan} />
          <DetailField label="Pendidikan" value={pregnantMotherData.pendidikan} />
          <DetailField label="Telepon" value={pregnantMotherData.telepon} />
        </DetailCard>

        {/* Informasi Kehamilan */}
        <DetailCard title="Informasi Kehamilan">
          <DetailField label="Hamil Ke" value={pregnantMotherData.hamilKe} />
          <DetailField label="Usia Kehamilan" value={pregnantMotherData.usiaKehamilan} />
          <DetailField label="HPHT" value={pregnantMotherData.hpht} />
          <DetailField label="HPL" value={pregnantMotherData.hpl} />
          <DetailField label="Riwayat Kehamilan" value={pregnantMotherData.riwayatKehamilan} />
          <DetailField label="Komplikasi Sebelumnya" value={pregnantMotherData.komplikasiSebelumnya} />
        </DetailCard>

        {/* Informasi Suami */}
        <DetailCard title="Informasi Suami">
          <DetailField label="Nama Suami" value={pregnantMotherData.namaSuami} />
          <DetailField label="Pekerjaan" value={pregnantMotherData.pekerjaanSuami} />
          <DetailField label="Telepon" value={pregnantMotherData.teleponSuami} />
        </DetailCard>

        {/* Alamat */}
        <DetailCard title="Alamat">
          <DetailField label="Alamat Lengkap" value={pregnantMotherData.alamat} />
          <DetailField label="Kelurahan" value={pregnantMotherData.kelurahan} />
          <DetailField label="Kecamatan" value={pregnantMotherData.kecamatan} />
          <DetailField label="Kabupaten" value={pregnantMotherData.kabupaten} />
          <DetailField label="Provinsi" value={pregnantMotherData.provinsi} />
          <DetailField label="Kode Pos" value={pregnantMotherData.kodePos} />
        </DetailCard>

        {/* Informasi Kesehatan */}
        <DetailCard title="Informasi Kesehatan">
          <DetailField label="Golongan Darah" value={pregnantMotherData.golonganDarah} />
          <DetailField label="BB Sebelum Hamil" value={pregnantMotherData.beratBadanSebelumHamil} />
          <DetailField label="BB Sekarang" value={pregnantMotherData.beratBadanSekarang} />
          <DetailField label="Tinggi Badan" value={pregnantMotherData.tinggiBadan} />
          <DetailField label="Tekanan Darah" value={pregnantMotherData.tekananDarah} />
          <DetailField label="Lingkar Lengan" value={pregnantMotherData.lingkarLengan} />
        </DetailCard>

        {/* Riwayat Medis */}
        <DetailCard title="Riwayat Medis">
          <DetailField label="Riwayat Penyakit" value={pregnantMotherData.riwayatPenyakit} />
          <DetailField label="Alergi Obat" value={pregnantMotherData.alergiObat} />
          <DetailField label="Riwayat Operasi" value={pregnantMotherData.riwayatOperasi} />
          <DetailField label="Obat Rutin" value={pregnantMotherData.obatRutin} />
        </DetailCard>

        {/* Kesehatan Kehamilan */}
        <DetailCard title="Kesehatan Kehamilan">
          <DetailField label="Keluhan Sekarang" value={pregnantMotherData.keluhanSekarang} />
          <DetailField label="Hasil Pemeriksaan" value={pregnantMotherData.hasilPemeriksaan} />
          <DetailField label="Imunisasi TT" value={pregnantMotherData.imunisasiTT} />
          <DetailField label="Tablet Fe" value={pregnantMotherData.tabletFe} />
        </DetailCard>

        {/* Informasi Kunjungan */}
        <DetailCard title="Informasi Kunjungan">
          <DetailField label="Kunjungan Terakhir" value={pregnantMotherData.kunjunganTerakhir} />
          <DetailField label="Keluhan Terakhir" value={pregnantMotherData.keluhanTerakhir} />
          <DetailField label="Tindakan Terakhir" value={pregnantMotherData.tindakanTerakhir} />
          <DetailField label="Kunjungan Berikut" value={pregnantMotherData.kunjunganBerikut} />
          <DetailField label="Tempat Persalinan" value={pregnantMotherData.tempatPersalinan} />
        </DetailCard>

        {/* Informasi Pendaftaran */}
        <DetailCard title="Informasi Pendaftaran">
          <DetailField label="Tanggal Daftar" value={pregnantMotherData.tanggalDaftar} />
          <DetailField label="Terakhir Update" value={pregnantMotherData.terakhirUpdate} />
        </DetailCard>

        <ThemedView style={styles.bottomSpacing} />
      </ScrollView>
    </DetailContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: AppTheme.colors.primary,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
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
  bottomSpacing: {
    height: 20,
  },
});