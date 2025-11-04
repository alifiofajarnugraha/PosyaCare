import { LinearGradient } from 'expo-linear-gradient';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { DetailCard, DetailContainer, DetailField, StatusBadge } from '../components/detail-item';
import { ThemedText } from '../components/themed-text';
import { ThemedView } from '../components/themed-view';
import { IconSymbol } from '../components/ui/icon-symbol';
import { AppTheme } from '../constants/AppTheme';

export default function DetailElderlyScreen() {
  const { id } = useLocalSearchParams();

  // Sample elderly data
  const elderlyData = {
    id: id || '1',
    nama: 'Haji Ahmad Subandi',
    nik: '3201234567890128',
    tempatLahir: 'Yogyakarta',
    tanggalLahir: '5 Agustus 1955',
    umur: '68 tahun',
    jenisKelamin: 'Laki-laki',
    agama: 'Islam',
    statusPerkawinan: 'Menikah',
    pekerjaan: 'Pensiunan PNS',
    pendidikan: 'S1',
    
    // Contact Information
    telepon: '081234567893',
    
    // Family Information
    namaKeluarga: 'Ibu Siti Khadijah (Istri)',
    hubunganKeluarga: 'Istri',
    teleponKeluarga: '081234567894',
    
    // Emergency Contact
    kontakDarurat: 'Ahmad Fauzi (Anak)',
    teleponDarurat: '081234567895',
    hubunganDarurat: 'Anak',
    
    // Address
    alamat: 'Jl. Kenanga No. 789, RT 03/RW 04',
    kelurahan: 'Gondokusuman',
    kecamatan: 'Gondokusuman',
    kabupaten: 'Yogyakarta',
    provinsi: 'DI Yogyakarta',
    kodePos: '55224',
    
    // Health Information
    golonganDarah: 'O+',
    beratBadan: '70 kg',
    tinggiBadan: '165 cm',
    tekananDarah: '140/90 mmHg',
    gulaDarah: '110 mg/dL',
    kolesterol: '200 mg/dL',
    
    // Medical History
    riwayatPenyakit: 'Hipertensi, Diabetes Tipe 2',
    obatRutin: 'Amlodipine 5mg, Metformin 500mg',
    alergiObat: 'Penisilin',
    riwayatOperasi: 'Operasi Katarak (2020)',
    
    // Functional Status
    statusFungsional: 'Mandiri dengan bantuan minimal',
    aktivitasHarian: 'Dapat mandi, makan, berpakaian sendiri',
    mobilitasGerak: 'Berjalan dengan tongkat',
    statusKognitif: 'Normal',
    
    // Health Services
    layananKesehatan: 'Puskesmas Gondokusuman',
    dokterKeluarga: 'Dr. Sari Indah, Sp.PD',
    asuransiKesehatan: 'BPJS Kesehatan',
    nomorBPJS: '0001234567890',
    
    // Social Information
    kondisiSosial: 'Tinggal dengan keluarga',
    dukunganKeluarga: 'Sangat mendukung',
    aktivitasSosial: 'Pengajian, arisan RT',
    
    // Visit Information
    kunjunganTerakhir: '15 Maret 2024',
    keluhanTerakhir: 'Nyeri lutut, tekanan darah tinggi',
    tindakanTerakhir: 'Pemeriksaan rutin, konseling diet',
    kunjunganBerikut: '15 April 2024',
    
    // Registration
    tanggalDaftar: '10 Januari 2024',
    terakhirUpdate: '15 Maret 2024',
  };

  const handleEdit = () => {
    Alert.alert('Edit Data', 'Fitur edit akan tersedia segera');
  };

  const handleDelete = () => {
    Alert.alert(
      'Hapus Data',
      'Apakah Anda yakin ingin menghapus data lansia ini?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: () => console.log('Data deleted') }
      ]
    );
  };

  const getRiskStatus = () => {
    const age = parseInt(elderlyData.umur);
    const hasChronicDisease = elderlyData.riwayatPenyakit !== 'Tidak ada';
    
    if (age >= 75 || hasChronicDisease) {
      return { label: 'Risiko Tinggi', type: 'warning' as const };
    } else if (age >= 65) {
      return { label: 'Risiko Sedang', type: 'info' as const };
    } else {
      return { label: 'Risiko Rendah', type: 'success' as const };
    }
  };

  const riskStatus = getRiskStatus();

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
          Detail Data Lansia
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
        {/* Header Card with Elderly Info */}
        <LinearGradient
          colors={[AppTheme.colors.accent, '#F59E0B']}
          style={styles.heroCard}
        >
          <Text style={styles.heroTitle}>
            {elderlyData.nama}
          </Text>
          <Text style={styles.heroSubtitle}>
            {elderlyData.jenisKelamin} • {elderlyData.umur}
          </Text>
          <StatusBadge 
            status={riskStatus.label} 
            type={riskStatus.type}
          />
        </LinearGradient>

        {/* Informasi Pribadi */}
        <DetailCard title="Informasi Pribadi">
          <DetailField label="NIK" value={elderlyData.nik} />
          <DetailField label="Tempat, Tanggal Lahir" value={`${elderlyData.tempatLahir}, ${elderlyData.tanggalLahir}`} />
          <DetailField label="Jenis Kelamin" value={elderlyData.jenisKelamin} />
          <DetailField label="Agama" value={elderlyData.agama} />
          <DetailField label="Status Perkawinan" value={elderlyData.statusPerkawinan} />
          <DetailField label="Pekerjaan" value={elderlyData.pekerjaan} />
          <DetailField label="Pendidikan" value={elderlyData.pendidikan} />
          <DetailField label="Telepon" value={elderlyData.telepon} />
        </DetailCard>

        {/* Informasi Keluarga */}
        <DetailCard title="Informasi Keluarga">
          <DetailField label="Nama Keluarga" value={elderlyData.namaKeluarga} />
          <DetailField label="Hubungan" value={elderlyData.hubunganKeluarga} />
          <DetailField label="Telepon Keluarga" value={elderlyData.teleponKeluarga} />
        </DetailCard>

        {/* Kontak Darurat */}
        <DetailCard title="Kontak Darurat">
          <DetailField label="Nama Kontak Darurat" value={elderlyData.kontakDarurat} />
          <DetailField label="Telepon Darurat" value={elderlyData.teleponDarurat} />
          <DetailField label="Hubungan" value={elderlyData.hubunganDarurat} />
        </DetailCard>

        {/* Alamat */}
        <DetailCard title="Alamat">
          <DetailField label="Alamat Lengkap" value={elderlyData.alamat} />
          <DetailField label="Kelurahan" value={elderlyData.kelurahan} />
          <DetailField label="Kecamatan" value={elderlyData.kecamatan} />
          <DetailField label="Kabupaten" value={elderlyData.kabupaten} />
          <DetailField label="Provinsi" value={elderlyData.provinsi} />
          <DetailField label="Kode Pos" value={elderlyData.kodePos} />
        </DetailCard>

        {/* Informasi Kesehatan */}
        <DetailCard title="Informasi Kesehatan">
          <DetailField label="Golongan Darah" value={elderlyData.golonganDarah} />
          <DetailField label="Berat Badan" value={elderlyData.beratBadan} />
          <DetailField label="Tinggi Badan" value={elderlyData.tinggiBadan} />
          <DetailField label="Tekanan Darah" value={elderlyData.tekananDarah} />
          <DetailField label="Gula Darah" value={elderlyData.gulaDarah} />
          <DetailField label="Kolesterol" value={elderlyData.kolesterol} />
        </DetailCard>

        {/* Riwayat Medis */}
        <DetailCard title="Riwayat Medis">
          <DetailField label="Riwayat Penyakit" value={elderlyData.riwayatPenyakit} />
          <DetailField label="Obat Rutin" value={elderlyData.obatRutin} />
          <DetailField label="Alergi Obat" value={elderlyData.alergiObat} />
          <DetailField label="Riwayat Operasi" value={elderlyData.riwayatOperasi} />
        </DetailCard>

        {/* Status Fungsional */}
        <DetailCard title="Status Fungsional">
          <DetailField label="Status Fungsional" value={elderlyData.statusFungsional} />
          <DetailField label="Aktivitas Harian" value={elderlyData.aktivitasHarian} />
          <DetailField label="Mobilitas Gerak" value={elderlyData.mobilitasGerak} />
          <DetailField label="Status Kognitif" value={elderlyData.statusKognitif} />
        </DetailCard>

        {/* Layanan Kesehatan */}
        <DetailCard title="Layanan Kesehatan">
          <DetailField label="Layanan Kesehatan" value={elderlyData.layananKesehatan} />
          <DetailField label="Dokter Keluarga" value={elderlyData.dokterKeluarga} />
          <DetailField label="Asuransi Kesehatan" value={elderlyData.asuransiKesehatan} />
          <DetailField label="Nomor BPJS" value={elderlyData.nomorBPJS} />
        </DetailCard>

        {/* Informasi Sosial */}
        <DetailCard title="Informasi Sosial">
          <DetailField label="Kondisi Sosial" value={elderlyData.kondisiSosial} />
          <DetailField label="Dukungan Keluarga" value={elderlyData.dukunganKeluarga} />
          <DetailField label="Aktivitas Sosial" value={elderlyData.aktivitasSosial} />
        </DetailCard>

        {/* Informasi Kunjungan */}
        <DetailCard title="Informasi Kunjungan">
          <DetailField label="Kunjungan Terakhir" value={elderlyData.kunjunganTerakhir} />
          <DetailField label="Keluhan Terakhir" value={elderlyData.keluhanTerakhir} />
          <DetailField label="Tindakan Terakhir" value={elderlyData.tindakanTerakhir} />
          <DetailField label="Kunjungan Berikut" value={elderlyData.kunjunganBerikut} />
        </DetailCard>

        {/* Informasi Pendaftaran */}
        <DetailCard title="Informasi Pendaftaran">
          <DetailField label="Tanggal Daftar" value={elderlyData.tanggalDaftar} />
          <DetailField label="Terakhir Update" value={elderlyData.terakhirUpdate} />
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