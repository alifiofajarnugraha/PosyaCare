import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FormCard, FormContainer, FormInput } from '../../components/form-components';
import { FormDatePicker } from '../../components/form-date-picker';
import { FormPicker } from '../../components/form-picker';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { AppTheme } from '../../constants/AppTheme';
import { PregnantMotherService } from '../../services/dataService';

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

export default function EditPregnantMotherScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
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
  const [isLoadingData, setIsLoadingData] = useState(true);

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

  useEffect(() => {
    loadMotherData();
  }, [id]);

  const loadMotherData = async () => {
    try {
      const mothers = await PregnantMotherService.getPregnantMothers();
      const mother = mothers.find(m => m.id === id);
      
      if (mother) {
        setFormData({
          namaLengkap: mother.namaLengkap,
          umur: mother.umur,
          namaSuami: mother.namaSuami || '',
          alamat: mother.alamat,
          rt: mother.rt || '',
          rw: mother.rw || '',
          kelurahan: mother.kelurahan || '',
          kecamatan: mother.kecamatan || '',
          golonganDarah: mother.golonganDarah || '',
          usiaKehamilan: mother.usiaKehamilan,
          perkiraanLahir: mother.perkiraanLahir,
          jumlahAnakSebelumnya: mother.jumlahAnakSebelumnya || '',
          riwayatKehamilanSebelumnya: mother.riwayatKehamilanSebelumnya || '',
          kondisiKesehatanSaatIni: mother.kondisiKesehatanSaatIni || '',
          catatanTambahan: mother.catatanTambahan || '',
        });
      }
    } catch (error) {
      console.error('Error loading pregnant mother data:', error);
      Alert.alert('Error', 'Gagal memuat data ibu hamil');
    } finally {
      setIsLoadingData(false);
    }
  };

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
        await PregnantMotherService.updatePregnantMother(id!, formData);
        
        // Show success notification with options
        Alert.alert(
          'Berhasil Diupdate',
          `Data ibu hamil "${formData.namaLengkap}" berhasil diperbarui!`,
          [
            {
              text: 'Lihat Detail',
              onPress: () => {
                router.back(); // Close current edit screen
                setTimeout(() => {
                  router.push(`/detail-pregnant-mother/${id}`);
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
      } catch (error) {
        console.error('Update error:', error);
        Alert.alert(
          'Error',
          'Gagal memperbarui data. Silakan coba lagi.',
          [{ text: 'OK' }],
          { cancelable: false }
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Batalkan',
      'Yakin ingin membatalkan perubahan?',
      [
        { text: 'Tidak', style: 'cancel' },
        { text: 'Ya', onPress: () => router.back() },
      ]
    );
  };

  if (isLoadingData) {
    return (
      <FormContainer>
        <ThemedView style={styles.loading}>
          <ThemedText>Memuat data...</ThemedText>
        </ThemedView>
      </FormContainer>
    );
  }

  return (
    <FormContainer>
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Edit Data Ibu Hamil
        </ThemedText>
        <ThemedView style={styles.headerSpacer} />
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
                    colors={[AppTheme.colors.pregnantGradient, AppTheme.colors.pregnant]}
          style={styles.heroCard}
        >
          <IconSymbol name="person.crop.circle.badge.plus" size={48} color="#fff" />
          <Text style={styles.heroTitle}>Edit Data Ibu Hamil</Text>
          <Text style={styles.heroSubtitle}>Perbarui informasi ibu hamil</Text>
        </LinearGradient>

        {/* Data Pribadi */}
        <FormCard title="Data Pribadi Ibu Hamil">

          <FormInput
            label="Nama Lengkap"
            value={formData.namaLengkap}
            onChangeText={(text) => updateField('namaLengkap', text)}
            placeholder="Masukkan nama lengkap ibu"
            required
            error={errors.namaLengkap}
          />

          <FormInput
            label="Umur (tahun)"
            value={formData.umur}
            onChangeText={(text) => updateField('umur', text)}
            placeholder="Contoh: 25"
            keyboardType="numeric"
            required
            error={errors.umur}
          />

          <FormInput
            label="Nama Suami"
            value={formData.namaSuami}
            onChangeText={(text) => updateField('namaSuami', text)}
            placeholder="Masukkan nama suami"
          />

          <FormPicker
            label="Golongan Darah"
            value={formData.golonganDarah}
            onValueChange={(value) => updateField('golonganDarah', value)}
            options={golonganDarahOptions}
          />
        </FormCard>

        {/* Alamat */}
        <FormCard title="Alamat">

          <FormInput
            label="Alamat Lengkap"
            value={formData.alamat}
            onChangeText={(text) => updateField('alamat', text)}
            placeholder="Jalan, No. Rumah"
            multiline
            required
            error={errors.alamat}
          />

          <FormInput
            label="RT"
            value={formData.rt}
            onChangeText={(text) => updateField('rt', text)}
            placeholder="001"
            keyboardType="numeric"
          />
          
          <FormInput
            label="RW"
            value={formData.rw}
            onChangeText={(text) => updateField('rw', text)}
            placeholder="002"
            keyboardType="numeric"
          />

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

        {/* Data Kehamilan */}
        <FormCard title="Data Kehamilan">

          <FormInput
            label="Usia Kehamilan (minggu)"
            value={formData.usiaKehamilan}
            onChangeText={(text) => updateField('usiaKehamilan', text)}
            placeholder="Contoh: 24"
            keyboardType="numeric"
            required
            error={errors.usiaKehamilan}
          />

          <FormDatePicker
            label="Perkiraan Tanggal Melahirkan"
            value={formData.perkiraanLahir}
            onChange={(date) => updateField('perkiraanLahir', date)}
            required
            error={errors.perkiraanLahir}
            minYear={new Date().getFullYear()}
            maxYear={new Date().getFullYear() + 5}
          />

          <FormInput
            label="Jumlah Anak Sebelumnya"
            value={formData.jumlahAnakSebelumnya}
            onChangeText={(text) => updateField('jumlahAnakSebelumnya', text)}
            placeholder="0 jika belum punya anak"
            keyboardType="numeric"
          />

          <FormPicker
            label="Riwayat Kehamilan Sebelumnya"
            value={formData.riwayatKehamilanSebelumnya}
            onValueChange={(value) => updateField('riwayatKehamilanSebelumnya', value)}
            options={riwayatKehamilanOptions}
          />
        </FormCard>

        {/* Data Kesehatan */}
        <FormCard title="Data Kesehatan">

          <FormInput
            label="Kondisi Kesehatan Saat Ini"
            value={formData.kondisiKesehatanSaatIni}
            onChangeText={(text) => updateField('kondisiKesehatanSaatIni', text)}
            placeholder="Sehat, hipertensi, diabetes, dll."
            multiline
          />

          <FormInput
            label="Catatan Tambahan"
            value={formData.catatanTambahan}
            onChangeText={(text) => updateField('catatanTambahan', text)}
            placeholder="Alergi, riwayat penyakit, atau catatan lainnya"
            multiline
          />
        </FormCard>

    {/* Bottom spacing */}
    <View style={styles.bottomSpacing} />
      </ScrollView>
    </FormContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  saveButton: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  form: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#4ECDC4',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  bottomSpacing: {
    height: 32,
  },
  headerSpacer: {
    height: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  heroCard: {
    padding: 24,
    marginBottom: 20,
    marginHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
});