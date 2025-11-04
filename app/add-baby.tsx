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
import { BabyService } from '../services/dataService';

interface BabyFormData {
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  namaAyah: string;
  namaIbu: string;
  golonganDarah: string;
  beratLahir: string;
  panjangLahir: string;
  alamat: string;
  rt: string;
  rw: string;
  kelurahan: string;
  kecamatan: string;
  noKartuKeluarga: string;
  catatan: string;
}

export default function AddBabyScreen() {
  const [formData, setFormData] = useState<BabyFormData>({
    namaLengkap: '',
    jenisKelamin: '',
    tempatLahir: '',
    tanggalLahir: '',
    namaAyah: '',
    namaIbu: '',
    golonganDarah: '',
    beratLahir: '',
    panjangLahir: '',
    alamat: '',
    rt: '',
    rw: '',
    kelurahan: '',
    kecamatan: '',
    noKartuKeluarga: '',
    catatan: '',
  });

  const [errors, setErrors] = useState<Partial<BabyFormData>>({});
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

  const updateField = (field: keyof BabyFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BabyFormData> = {};

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap wajib diisi';
    }

    if (!formData.jenisKelamin) {
      newErrors.jenisKelamin = 'Jenis kelamin wajib dipilih';
    }

    if (!formData.tempatLahir.trim()) {
      newErrors.tempatLahir = 'Tempat lahir wajib diisi';
    }

    if (!formData.tanggalLahir.trim()) {
      newErrors.tanggalLahir = 'Tanggal lahir wajib diisi';
    }

    if (!formData.namaIbu.trim()) {
      newErrors.namaIbu = 'Nama ibu wajib diisi';
    }

    if (!formData.beratLahir.trim()) {
      newErrors.beratLahir = 'Berat lahir wajib diisi';
    } else if (isNaN(Number(formData.beratLahir))) {
      newErrors.beratLahir = 'Berat lahir harus berupa angka';
    }

    if (!formData.panjangLahir.trim()) {
      newErrors.panjangLahir = 'Panjang lahir wajib diisi';
    } else if (isNaN(Number(formData.panjangLahir))) {
      newErrors.panjangLahir = 'Panjang lahir harus berupa angka';
    }

    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      setIsLoading(true);
      try {
        const savedBaby = await BabyService.saveBaby(formData);
        
        if (Platform.OS === 'web') {
          const action = window.confirm(
            `Berhasil! Data bayi "${formData.namaLengkap}" berhasil disimpan!\n\nKlik OK untuk melihat detail, atau Cancel untuk kembali ke daftar data.`
          );
          
          router.back();
          if (action) {
            setTimeout(() => {
              router.push(`/detail-baby/${savedBaby.id}`);
            }, 100);
          } else {
            setTimeout(() => {
              router.push('/(tabs)/explore');
            }, 100);
          }
        } else {
          Alert.alert(
            'Berhasil',
            `Data bayi "${formData.namaLengkap}" berhasil disimpan!`,
            [
              {
                text: 'Lihat Detail',
                onPress: () => {
                  router.back();
                  setTimeout(() => {
                    router.push(`/detail-baby/${savedBaby.id}`);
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
          colors={[AppTheme.colors.primary, AppTheme.colors.secondary]}
          style={styles.header}
        >
          <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={AppTheme.colors.surface} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Tambah Data Bayi</Text>
            <Text style={styles.headerSubtitle}>👶 Lengkapi informasi bayi</Text>
          </View>
          <View style={styles.headerSpacer} />
        </LinearGradient>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Info Card */}
          <InfoCard
            type="info"
            icon="ℹ️"
            message="Lengkapi data dengan benar. Field yang bertanda (*) wajib diisi."
          />

          {/* Data Pribadi */}
          <FormCard title="Data Pribadi Bayi" icon="👶">
            <FormInput
              label="Nama Lengkap"
              value={formData.namaLengkap}
              onChangeText={(text) => updateField('namaLengkap', text)}
              placeholder="Masukkan nama lengkap bayi"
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
                <FormPicker
                  label="Golongan Darah"
                  value={formData.golonganDarah}
                  onValueChange={(value) => updateField('golonganDarah', value)}
                  options={golonganDarahOptions}
                  placeholder="Pilih Golongan Darah"
                />
              </View>
            </View>

            <FormInput
              label="Tempat Lahir"
              value={formData.tempatLahir}
              onChangeText={(text) => updateField('tempatLahir', text)}
              placeholder="Contoh: Jakarta"
              required
              error={errors.tempatLahir}
              icon="📍"
            />

            <FormDatePicker
              label="Tanggal Lahir"
              value={formData.tanggalLahir}
              onChange={(date) => updateField('tanggalLahir', date)}
              required
              error={errors.tanggalLahir}
              minYear={1950}
              maxYear={new Date().getFullYear()}
            />
          </FormCard>

          {/* Data Kelahiran */}
          <FormCard title="Data Kelahiran" icon="📊">
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Berat Lahir (kg)"
                  value={formData.beratLahir}
                  onChangeText={(text) => updateField('beratLahir', text)}
                  placeholder="3.2"
                  keyboardType="numeric"
                  required
                  error={errors.beratLahir}
                  icon="⚖️"
                />
              </View>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Panjang Lahir (cm)"
                  value={formData.panjangLahir}
                  onChangeText={(text) => updateField('panjangLahir', text)}
                  placeholder="50"
                  keyboardType="numeric"
                  required
                  error={errors.panjangLahir}
                  icon="📏"
                />
              </View>
            </View>
          </FormCard>

          {/* Data Orang Tua */}
          <FormCard title="Data Orang Tua" icon="👨‍👩‍👧‍👦">
            <FormInput
              label="Nama Ayah"
              value={formData.namaAyah}
              onChangeText={(text) => updateField('namaAyah', text)}
              placeholder="Masukkan nama ayah"
              icon="👨"
            />

            <FormInput
              label="Nama Ibu"
              value={formData.namaIbu}
              onChangeText={(text) => updateField('namaIbu', text)}
              placeholder="Masukkan nama ibu"
              required
              error={errors.namaIbu}
              icon="👩"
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

          {/* Data Tambahan */}
          <FormCard title="Data Tambahan" icon="📋">
            <FormInput
              label="Nomor Kartu Keluarga"
              value={formData.noKartuKeluarga}
              onChangeText={(text) => updateField('noKartuKeluarga', text)}
              placeholder="16 digit nomor KK"
              keyboardType="numeric"
              icon="🆔"
            />

            <FormInput
              label="Catatan"
              value={formData.catatan}
              onChangeText={(text) => updateField('catatan', text)}
              placeholder="Riwayat kesehatan awal atau catatan lainnya"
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
              variant="primary"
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
    width: 48, // Same width as back button for centering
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