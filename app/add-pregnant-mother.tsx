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
import { PregnantMotherService } from '../services/dataService';

interface PregnantMotherFormData {
  namaLengkap: string;
  umur: string;
  namaSuami: string;
  alamat: string;
  rt: string;
  rw: string;
  kelurahan: string;
  kecamatan: string;
  golonganDarah: string;
  usiaKehamilan: string;
  perkiraanLahir: string;
  jumlahAnakSebelumnya: string;
  riwayatKehamilanSebelumnya: string;
  kondisiKesehatanSaatIni: string;
  catatanTambahan: string;
}

export default function AddPregnantMotherScreen() {
  const [formData, setFormData] = useState<PregnantMotherFormData>({
    namaLengkap: '',
    umur: '',
    namaSuami: '',
    alamat: '',
    rt: '',
    rw: '',
    kelurahan: '',
    kecamatan: '',
    golonganDarah: '',
    usiaKehamilan: '',
    perkiraanLahir: '',
    jumlahAnakSebelumnya: '',
    riwayatKehamilanSebelumnya: '',
    kondisiKesehatanSaatIni: '',
    catatanTambahan: '',
  });

  const [errors, setErrors] = useState<Partial<PregnantMotherFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const golonganDarahOptions = [
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'AB', value: 'AB' },
    { label: 'O', value: 'O' },
    { label: 'Belum Diketahui', value: 'unknown' },
  ];

  const riwayatKehamilanOptions = [
    { label: 'Normal', value: 'normal' },
    { label: 'Operasi Caesar', value: 'caesar' },
    { label: 'Keguguran', value: 'keguguran' },
    { label: 'Kehamilan Pertama', value: 'pertama' },
  ];

  const updateField = (field: keyof PregnantMotherFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PregnantMotherFormData> = {};

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap wajib diisi';
    }

    if (!formData.umur.trim()) {
      newErrors.umur = 'Umur wajib diisi';
    } else if (isNaN(Number(formData.umur)) || Number(formData.umur) < 12 || Number(formData.umur) > 50) {
      newErrors.umur = 'Umur harus berupa angka antara 12-50 tahun';
    }

    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat wajib diisi';
    }

    if (!formData.usiaKehamilan.trim()) {
      newErrors.usiaKehamilan = 'Usia kehamilan wajib diisi';
    } else if (isNaN(Number(formData.usiaKehamilan)) || Number(formData.usiaKehamilan) < 1 || Number(formData.usiaKehamilan) > 42) {
      newErrors.usiaKehamilan = 'Usia kehamilan harus berupa angka antara 1-42 minggu';
    }

    if (!formData.perkiraanLahir.trim()) {
      newErrors.perkiraanLahir = 'Perkiraan tanggal melahirkan wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      setIsLoading(true);
      try {
        const savedMother = await PregnantMotherService.savePregnantMother(formData);
        
        if (Platform.OS === 'web') {
          const action = window.confirm(
            `Berhasil! Data ibu hamil "${formData.namaLengkap}" berhasil disimpan!\n\nKlik OK untuk melihat detail, atau Cancel untuk kembali ke daftar data.`
          );
          
          router.back();
          if (action) {
            setTimeout(() => {
              router.push(`/detail-pregnant-mother/${savedMother.id}`);
            }, 100);
          } else {
            setTimeout(() => {
              router.push('/(tabs)/explore');
            }, 100);
          }
        } else {
          Alert.alert(
            'Berhasil',
            `Data ibu hamil "${formData.namaLengkap}" berhasil disimpan!`,
            [
              {
                text: 'Lihat Detail',
                onPress: () => {
                  router.back();
                  setTimeout(() => {
                    router.push(`/detail-pregnant-mother/${savedMother.id}`);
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
          colors={[AppTheme.colors.secondary, AppTheme.colors.accent]}
          style={styles.header}
        >
          <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={AppTheme.colors.surface} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Tambah Data Ibu Hamil</Text>
            <Text style={styles.headerSubtitle}>🤰 Lengkapi informasi kehamilan</Text>
          </View>
          <View style={styles.headerSpacer} />
        </LinearGradient>

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Info Card */}
          <InfoCard
            type="info"
            icon="ℹ️"
            message="Lengkapi data kehamilan dengan teliti. Field yang bertanda (*) wajib diisi."
          />

          {/* Data Pribadi */}
          <FormCard title="Data Pribadi" icon="👩">
            <FormInput
              label="Nama Lengkap"
              value={formData.namaLengkap}
              onChangeText={(text) => updateField('namaLengkap', text)}
              placeholder="Masukkan nama lengkap ibu"
              required
              error={errors.namaLengkap}
              icon="👤"
            />

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Umur"
                  value={formData.umur}
                  onChangeText={(text) => updateField('umur', text)}
                  placeholder="25"
                  keyboardType="numeric"
                  required
                  error={errors.umur}
                  icon="🎂"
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
              label="Nama Suami"
              value={formData.namaSuami}
              onChangeText={(text) => updateField('namaSuami', text)}
              placeholder="Masukkan nama suami"
              icon="👨"
            />
          </FormCard>

          {/* Data Kehamilan */}
          <FormCard title="Data Kehamilan" icon="🤰">
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Usia Kehamilan"
                  value={formData.usiaKehamilan}
                  onChangeText={(text) => updateField('usiaKehamilan', text)}
                  placeholder="20 minggu"
                  keyboardType="numeric"
                  required
                  error={errors.usiaKehamilan}
                  icon="📅"
                />
              </View>
              <View style={styles.halfWidth}>
                <FormInput
                  label="Jumlah Anak Sebelumnya"
                  value={formData.jumlahAnakSebelumnya}
                  onChangeText={(text) => updateField('jumlahAnakSebelumnya', text)}
                  placeholder="0, 1, 2, dst"
                  keyboardType="numeric"
                  icon="�"
                />
              </View>
            </View>

            <FormDatePicker
              label="Perkiraan Tanggal Melahirkan"
              value={formData.perkiraanLahir}
              onChange={(date) => updateField('perkiraanLahir', date)}
              required
              error={errors.perkiraanLahir}
              minYear={new Date().getFullYear()}
              maxYear={new Date().getFullYear() + 5}
            />

            <FormPicker
              label="Riwayat Kehamilan Sebelumnya"
              value={formData.riwayatKehamilanSebelumnya}
              onValueChange={(value) => updateField('riwayatKehamilanSebelumnya', value)}
              options={riwayatKehamilanOptions}
              placeholder="Pilih Riwayat"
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
              label="Kondisi Kesehatan Saat Ini"
              value={formData.kondisiKesehatanSaatIni}
              onChangeText={(text) => updateField('kondisiKesehatanSaatIni', text)}
              placeholder="Sehat, diabetes gestasional, hipertensi, dll"
              multiline
              icon="💊"
            />

            <FormInput
              label="Catatan Tambahan"
              value={formData.catatanTambahan}
              onChangeText={(text) => updateField('catatanTambahan', text)}
              placeholder="Alergi, riwayat penyakit, atau catatan lainnya"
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
              variant="secondary"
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