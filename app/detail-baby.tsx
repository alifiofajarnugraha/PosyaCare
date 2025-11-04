import { DetailCard, DetailContainer, DetailField, StatusBadge } from '@/components/detail-item';
import { AppTheme } from '@/constants/AppTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity } from 'react-native';

export default function DetailBabyScreen() {
  const { id } = useLocalSearchParams();

  // Sample baby data - in real app this would come from API/database
  const babyData = {
    id: id || '1',
    nama: 'Ahmad Fajri',
    nik: '3201234567890123',
    tempatLahir: 'Jakarta',
    tanggalLahir: '15 Januari 2024',
    jenisKelamin: 'Laki-laki',
    beratLahir: '3.2 kg',
    tinggiLahir: '48 cm',
    lingkarKepala: '34 cm',
    kondisiLahir: 'Sehat',
    
    // Parent Information
    namaIbu: 'Siti Aminah',
    namaAyah: 'Budi Santoso',
    nikIbu: '3201234567890124',
    nikAyah: '3201234567890125',
    teleponOrtu: '081234567890',
    
    // Address
    alamat: 'Jl. Melati No. 123, RT 01/RW 05',
    kelurahan: 'Kebon Jeruk',
    kecamatan: 'Kebon Jeruk',
    kabupaten: 'Jakarta Barat',
    provinsi: 'DKI Jakarta',
    kodePos: '11530',
    
    // Health Status
    statusImunisasi: 'Lengkap',
    riwayatPenyakit: 'Tidak ada',
    alergi: 'Tidak ada',
    
    // Dates
    tanggalDaftar: '20 Januari 2024',
    terakhirUpdate: '15 Maret 2024',
  };

  const handleEdit = () => {
    Alert.alert('Edit Data', 'Fitur edit akan tersedia segera');
  };

  const handleDelete = () => {
    Alert.alert(
      'Hapus Data',
      'Apakah Anda yakin ingin menghapus data bayi ini?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: () => console.log('Data deleted') }
      ]
    );
  };

  return (
    <DetailContainer>
      <Stack.Screen 
        options={{ 
          title: `Detail Bayi - ${babyData.nama}`,
          headerStyle: { backgroundColor: AppTheme.colors.primary },
          headerTintColor: AppTheme.colors.surface,
          headerRight: () => (
            <TouchableOpacity onPress={handleEdit} style={{ marginRight: 15 }}>
              <Text style={{ color: AppTheme.colors.surface, fontSize: 16 }}>✏️</Text>
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Card with Gradient */}
        <LinearGradient
          colors={[AppTheme.colors.primary, '#6B46C1']}
          style={{
            margin: AppTheme.spacing.lg,
            borderRadius: AppTheme.borderRadius.xl,
            padding: AppTheme.spacing.xl,
            alignItems: 'center',
          }}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: AppTheme.colors.surface,
            marginBottom: AppTheme.spacing.sm,
          }}>
            👶 {babyData.nama}
          </Text>
          <StatusBadge 
            status={babyData.kondisiLahir} 
            type="success"
          />
        </LinearGradient>

        {/* Personal Information */}
        <DetailCard title="📋 Informasi Pribadi" icon="👶">
          <DetailField label="Nama Lengkap" value={babyData.nama} icon="👤" />
          <DetailField label="NIK" value={babyData.nik} icon="🆔" />
          <DetailField label="Tempat Lahir" value={babyData.tempatLahir} icon="📍" />
          <DetailField label="Tanggal Lahir" value={babyData.tanggalLahir} icon="📅" />
          <DetailField label="Jenis Kelamin" value={babyData.jenisKelamin} icon="⚧" />
        </DetailCard>

        {/* Birth Information */}
        <DetailCard title="🏥 Informasi Kelahiran" icon="🍼">
          <DetailField label="Berat Lahir" value={babyData.beratLahir} icon="⚖️" />
          <DetailField label="Tinggi Lahir" value={babyData.tinggiLahir} icon="📏" />
          <DetailField label="Lingkar Kepala" value={babyData.lingkarKepala} icon="🔄" />
          <DetailField label="Kondisi Lahir" value={babyData.kondisiLahir} icon="❤️" />
        </DetailCard>

        {/* Parent Information */}
        <DetailCard title="👨‍👩‍👧‍👦 Informasi Orang Tua" icon="👪">
          <DetailField label="Nama Ibu" value={babyData.namaIbu} icon="👩" />
          <DetailField label="NIK Ibu" value={babyData.nikIbu} icon="🆔" />
          <DetailField label="Nama Ayah" value={babyData.namaAyah} icon="👨" />
          <DetailField label="NIK Ayah" value={babyData.nikAyah} icon="🆔" />
          <DetailField label="Telepon" value={babyData.teleponOrtu} icon="📱" />
        </DetailCard>

        {/* Address Information */}
        <DetailCard title="🏠 Alamat" icon="📍">
          <DetailField label="Alamat" value={babyData.alamat} icon="🏠" />
          <DetailField label="Kelurahan" value={babyData.kelurahan} icon="🏘️" />
          <DetailField label="Kecamatan" value={babyData.kecamatan} icon="🏙️" />
          <DetailField label="Kabupaten" value={babyData.kabupaten} icon="🌆" />
          <DetailField label="Provinsi" value={babyData.provinsi} icon="🗺️" />
          <DetailField label="Kode Pos" value={babyData.kodePos} icon="📮" />
        </DetailCard>

        {/* Health Information */}
        <DetailCard title="🩺 Informasi Kesehatan" icon="❤️">
          <DetailField label="Status Imunisasi" value={babyData.statusImunisasi} icon="💉" />
          <DetailField label="Riwayat Penyakit" value={babyData.riwayatPenyakit} icon="📋" />
          <DetailField label="Alergi" value={babyData.alergi} icon="⚠️" />
        </DetailCard>

        {/* Registration Information */}
        <DetailCard title="📅 Informasi Pendaftaran" icon="📝">
          <DetailField label="Tanggal Daftar" value={babyData.tanggalDaftar} icon="📅" />
          <DetailField label="Terakhir Update" value={babyData.terakhirUpdate} icon="🔄" />
        </DetailCard>

        {/* Action Buttons */}
        <LinearGradient
          colors={['#ef4444', '#dc2626']}
          style={{
            margin: AppTheme.spacing.lg,
            borderRadius: AppTheme.borderRadius.md,
            overflow: 'hidden',
          }}
        >
          <TouchableOpacity
            onPress={handleDelete}
            style={{
              padding: AppTheme.spacing.lg,
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: AppTheme.colors.surface,
              fontSize: 16,
              fontWeight: '600',
            }}>
              🗑️ Hapus Data
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Bottom spacing */}
        <Text style={{ height: 50 }} />
      </ScrollView>
    </DetailContainer>
  );
}