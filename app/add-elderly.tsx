import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    FormButton,
    FormCard,
    FormContainer,
    FormInput,
    InfoCard
} from '../components/form-components';
import { FormDatePicker } from '../components/form-date-picker';
import { FormPicker } from '../components/form-picker';
import { IconSymbol } from '../components/ui/icon-symbol';
import { AppTheme } from '../constants/AppTheme';
import { ElderlyService } from '../services/dataService';

interface ElderlyFormData {
  namaLengkap: string;
  jenisKelamin: string;
  umur: string;
  tanggalLahir: string;
  alamat: string;
  rt: string;
  rw: string;
  kelurahan: string;
  kecamatan: string;
  golonganDarah: string;
  riwayatPenyakit: string;
  kondisiKesehatanSaatIni: string;
  namaKontakKeluarga: string;
  nomorKontakKeluarga: string;
  hubunganKeluarga: string;
  catatanTambahan: string;
}

export default function AddElderlyScreen() {
  const [formData, setFormData] = useState<ElderlyFormData>({
    namaLengkap: '',
    jenisKelamin: '',
    umur: '',
    tanggalLahir: '',
    alamat: '',
    rt: '',
    rw: '',
    kelurahan: '',
    kecamatan: '',
    golonganDarah: '',
    riwayatPenyakit: '',
    kondisiKesehatanSaatIni: '',
    namaKontakKeluarga: '',
    nomorKontakKeluarga: '',
    hubunganKeluarga: '',
    catatanTambahan: '',
  });

  const [errors, setErrors] = useState<Partial<ElderlyFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const jenisKelaminOptions = [
    { label: 'Laki-laki', value: 'L' },
    { label: 'Perempuan', value: 'P' },
  ];

  const golonganDarahOptions = [
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'AB', value: 'AB' },
    { label: 'O', value: 'O' },
    { label: 'Belum Diketahui', value: 'unknown' },
  ];

  const updateField = (field: keyof ElderlyFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ElderlyFormData> = {};

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap wajib diisi';
    }

    if (!formData.jenisKelamin) {
      newErrors.jenisKelamin = 'Jenis kelamin wajib dipilih';
    }

    if (!formData.umur.trim()) {
      newErrors.umur = 'Umur wajib diisi';
    } else if (isNaN(Number(formData.umur)) || Number(formData.umur) < 60 || Number(formData.umur) > 120) {
      newErrors.umur = 'Umur harus berupa angka antara 60-120 tahun';
    }

    if (!formData.tanggalLahir.trim()) {
      newErrors.tanggalLahir = 'Tanggal lahir wajib diisi';
    }

    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat wajib diisi';
    }

    if (!formData.namaKontakKeluarga.trim()) {
      newErrors.namaKontakKeluarga = 'Nama kontak keluarga wajib diisi';
    }

    if (!formData.nomorKontakKeluarga.trim()) {
      newErrors.nomorKontakKeluarga = 'Nomor kontak keluarga wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      setIsLoading(true);
      try {
        const savedElderly = await ElderlyService.saveElderly(formData);
        
        if (Platform.OS === 'web') {
          const action = window.confirm(
            `Berhasil! Data lansia "${formData.namaLengkap}" berhasil disimpan!\n\nKlik OK untuk melihat detail, atau Cancel untuk kembali ke daftar data.`
          );
          
          router.back();
          if (action) {
            setTimeout(() => {
              router.push(`/detail-elderly/${savedElderly.id}`);
            }, 100);
          } else {
            setTimeout(() => {
              router.push('/(tabs)/explore');
            }, 100);
          }
        } else {
          Alert.alert(
            'Berhasil',
            `Data lansia "${formData.namaLengkap}" berhasil disimpan!`,
            [
              {
                text: 'Lihat Detail',
                onPress: () => {
                  router.back();
                  setTimeout(() => {
                    router.push(`/detail-elderly/${savedElderly.id}`);
                  }, 200);
                },
              },
              {
                text: 'Kembali ke Data',
                onPress: () => {
                  router.back();
                  setTimeout(() => {
                    router.push('/(tabs)/explore');
                  }, 200);
                },
              },
            ],
            { cancelable: false }
          );
        }
      } catch (error) {
        console.error('Save error:', error);
        if (Platform.OS === 'web') {
          alert('Error: Gagal menyimpan data. Silakan coba lagi.');
        } else {
          Alert.alert(
            'Error',
            'Gagal menyimpan data. Silakan coba lagi.',
            [{ text: 'OK' }],
            { cancelable: false }
          );
        }
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Batalkan',
      'Yakin ingin membatalkan? Data yang sudah diisi akan hilang.',
      [
        { text: 'Tidak', style: 'cancel' },
        { text: 'Ya', onPress: () => router.back() },
      ]
    );
  };

  return (
    <FormContainer>
      <SafeAreaView style={styles.container}>
        {/* Modern Header */}
        <LinearGradient
          colors={[AppTheme.colors.accent, AppTheme.colors.warning]}
          style={styles.header}
        >
          <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={AppTheme.colors.surface} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Tambah Data Lansia</Text>
            <Text style={styles.headerSubtitle}>👴 Lengkapi informasi lansia</Text>
          </View>
          <View style={styles.headerSpacer} />
        </LinearGradient>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Info Card */}
          <InfoCard
            type="warning"
            icon="⚠️"
            message="Pastikan data kontak keluarga benar untuk keperluan darurat. Field yang bertanda (*) wajib diisi."
          />

          {/* Data Pribadi */}
          <FormCard title="Data Pribadi" icon="👴">
            <FormInput
              label="Nama Lengkap"
              value={formData.namaLengkap}
              onChangeText={(text) => updateField('namaLengkap', text)}
              placeholder="Masukkan nama lengkap lansia"
              required
              error={errors.namaLengkap}
              icon="👤"
            />

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormPicker
                  label="Jenis Kelamin"
                  value={formData.jenisKelamin}
                  onValueChange={(value) => updateField('jenisKelamin', value)}
                  options={jenisKelaminOptions}
                  placeholder="Pilih Jenis Kelamin"
                  required
                  error={errors.jenisKelamin}
                />
              </View>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Umur"
                  value={formData.umur}
                  onChangeText={(text) => updateField('umur', text)}
                  placeholder="70"
                  keyboardType="numeric"
                  required
                  error={errors.umur}
                  icon="🎂"
                />
              </View>
            </View>

            <FormDatePicker
              label="Tanggal Lahir"
              value={formData.tanggalLahir}
              onChange={(date) => updateField('tanggalLahir', date)}
              required
              error={errors.tanggalLahir}
              minYear={1940}
              maxYear={new Date().getFullYear()}
            />

            <FormPicker
              label="Golongan Darah"
              value={formData.golonganDarah}
              onValueChange={(value) => updateField('golonganDarah', value)}
              options={golonganDarahOptions}
              placeholder="Pilih Golongan Darah"
            />
          </FormCard>

          {/* Alamat */}
          <FormCard title="Alamat Lengkap" icon="🏠">
            <FormInput
              label="Alamat"
              value={formData.alamat}
              onChangeText={(text) => updateField('alamat', text)}
              placeholder="Jalan, No. Rumah"
              multiline
              required
              error={errors.alamat}
              icon="📍"
            />

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  label="RT"
                  value={formData.rt}
                  onChangeText={(text) => updateField('rt', text)}
                  placeholder="001"
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.halfWidth}>
                <FormInput
                  label="RW"
                  value={formData.rw}
                  onChangeText={(text) => updateField('rw', text)}
                  placeholder="002"
                  keyboardType="numeric"
                />
              </View>
            </View>

            <FormInput
              label="Kelurahan"
              value={formData.kelurahan}
              onChangeText={(text) => updateField('kelurahan', text)}
              placeholder="Nama kelurahan"
            />

            <FormInput
              label="Kecamatan"
              value={formData.kecamatan}
              onChangeText={(text) => updateField('kecamatan', text)}
              placeholder="Nama kecamatan"
            />
          </FormCard>

          {/* Kondisi Kesehatan */}
          <FormCard title="Kondisi Kesehatan" icon="🩺">
            <FormInput
              label="Riwayat Penyakit"
              value={formData.riwayatPenyakit}
              onChangeText={(text) => updateField('riwayatPenyakit', text)}
              placeholder="Diabetes, hipertensi, jantung, stroke, dll"
              multiline
              icon="📋"
            />

            <FormInput
              label="Kondisi Kesehatan Saat Ini"
              value={formData.kondisiKesehatanSaatIni}
              onChangeText={(text) => updateField('kondisiKesehatanSaatIni', text)}
              placeholder="Sehat, sakit ringan, perlu perawatan khusus, dll"
              multiline
              icon="💊"
            />
          </FormCard>

          {/* Kontak Keluarga */}
          <FormCard title="Kontak Keluarga" icon="📞">
            <FormInput
              label="Nama Kontak Keluarga"
              value={formData.namaKontakKeluarga}
              onChangeText={(text) => updateField('namaKontakKeluarga', text)}
              placeholder="Nama anggota keluarga yang bisa dihubungi"
              required
              error={errors.namaKontakKeluarga}
              icon="👥"
            />

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Nomor Telepon"
                  value={formData.nomorKontakKeluarga}
                  onChangeText={(text) => updateField('nomorKontakKeluarga', text)}
                  placeholder="08xxxxxxxxxx"
                  keyboardType="phone-pad"
                  required
                  error={errors.nomorKontakKeluarga}
                  icon="📱"
                />
              </View>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Hubungan Keluarga"
                  value={formData.hubunganKeluarga}
                  onChangeText={(text) => updateField('hubunganKeluarga', text)}
                  placeholder="Anak, Menantu, Cucu, dll"
                  icon="👨‍👩‍👧‍👦"
                />
              </View>
            </View>
          </FormCard>

          {/* Catatan Tambahan */}
          <FormCard title="Catatan Tambahan" icon="📝">
            <FormInput
              label="Catatan Tambahan"
              value={formData.catatanTambahan}
              onChangeText={(text) => updateField('catatanTambahan', text)}
              placeholder="Alergi obat, kebutuhan khusus, atau informasi penting lainnya"
              multiline
              icon="📝"
            />
          </FormCard>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <FormButton
              title="Batal"
              onPress={handleCancel}
              variant="outline"
              icon="❌"
              style={styles.cancelButton}
            />
            <FormButton
              title={isLoading ? "Menyimpan..." : "Simpan Data"}
              onPress={handleSave}
              variant="accent"
              loading={isLoading}
              disabled={isLoading}
              icon="💾"
              style={styles.saveButton}
            />
          </View>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </FormContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.xl,
    paddingTop: AppTheme.spacing.xxl,
    ...AppTheme.shadows.sm,
  },
  backButton: {
    padding: AppTheme.spacing.sm,
    borderRadius: AppTheme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppTheme.colors.surface,
    marginBottom: AppTheme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: 14,
    color: AppTheme.colors.surface,
    opacity: 0.9,
  },
  headerSpacer: {
    width: 48,
  },
  scrollContainer: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: AppTheme.spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.xl,
    gap: AppTheme.spacing.md,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 2,
  },
  bottomSpacing: {
    height: AppTheme.spacing.xxl,
  },
});