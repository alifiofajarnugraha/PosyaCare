import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FormButton, FormCard, FormContainer, FormInput } from '../../components/form-components';
import { FormDatePicker } from '../../components/form-date-picker';
import { FormPicker } from '../../components/form-picker';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { AppTheme } from '../../constants/AppTheme';
import { ElderlyService } from '../../services/dataService';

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

export default function EditElderlyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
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
  const [isLoadingData, setIsLoadingData] = useState(true);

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

  const hubunganKeluargaOptions = [
    { label: 'Anak', value: 'anak' },
    { label: 'Menantu', value: 'menantu' },
    { label: 'Cucu', value: 'cucu' },
    { label: 'Saudara', value: 'saudara' },
    { label: 'Tetangga', value: 'tetangga' },
    { label: 'Lainnya', value: 'lainnya' },
  ];

  useEffect(() => {
    loadElderlyData();
  }, [id]);

  const loadElderlyData = async () => {
    try {
      const elderlies = await ElderlyService.getElderlies();
      const elderly = elderlies.find(e => e.id === id);
      
      if (elderly) {
        setFormData({
          namaLengkap: elderly.namaLengkap,
          jenisKelamin: elderly.jenisKelamin,
          umur: elderly.umur,
          tanggalLahir: elderly.tanggalLahir,
          alamat: elderly.alamat,
          rt: elderly.rt || '',
          rw: elderly.rw || '',
          kelurahan: elderly.kelurahan || '',
          kecamatan: elderly.kecamatan || '',
          golonganDarah: elderly.golonganDarah || '',
          riwayatPenyakit: elderly.riwayatPenyakit || '',
          kondisiKesehatanSaatIni: elderly.kondisiKesehatanSaatIni || '',
          namaKontakKeluarga: elderly.namaKontakKeluarga,
          nomorKontakKeluarga: elderly.nomorKontakKeluarga,
          hubunganKeluarga: elderly.hubunganKeluarga || '',
          catatanTambahan: elderly.catatanTambahan || '',
        });
      }
    } catch (error) {
      console.error('Error loading elderly data:', error);
      Alert.alert('Error', 'Gagal memuat data lansia');
    } finally {
      setIsLoadingData(false);
    }
  };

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
        await ElderlyService.updateElderly(id!, formData);
        
        // Show success notification with options
        Alert.alert(
          'Berhasil Diupdate',
          `Data lansia "${formData.namaLengkap}" berhasil diperbarui!`,
          [
            {
              text: 'Lihat Detail',
              onPress: () => {
                router.back(); // Close current edit screen
                setTimeout(() => {
                  router.push(`/detail-elderly/${id}`);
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
          Edit Data Lansia
        </ThemedText>
        <ThemedView style={styles.headerSpacer} />
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={[AppTheme.colors.elderly, '#B19CD9']}
          style={styles.heroCard}
        >
          <IconSymbol name="person.crop.circle" size={48} color="#fff" />
          <Text style={styles.heroTitle}>Edit Data Lansia</Text>
          <Text style={styles.heroSubtitle}>Perbarui informasi lansia</Text>
        </LinearGradient>

        {/* Data Pribadi */}
        <FormCard title="Data Pribadi Lansia">

          <FormInput
            label="Nama Lengkap"
            value={formData.namaLengkap}
            onChangeText={(text) => updateField('namaLengkap', text)}
            placeholder="Masukkan nama lengkap lansia"
            required
            error={errors.namaLengkap}
          />

          <FormPicker
            label="Jenis Kelamin"
            value={formData.jenisKelamin}
            onValueChange={(value) => updateField('jenisKelamin', value)}
            options={jenisKelaminOptions}
            required
            error={errors.jenisKelamin}
          />

          <FormInput
            label="Umur (tahun)"
            value={formData.umur}
            onChangeText={(text) => updateField('umur', text)}
            placeholder="Contoh: 65"
            keyboardType="numeric"
            required
            error={errors.umur}
          />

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
          />
        </FormCard>

        {/* Alamat */}
        <FormCard title="Alamat Lengkap">

          <FormInput
            label="Alamat Lengkap"
            value={formData.alamat}
            onChangeText={(text) => updateField('alamat', text)}
            placeholder="Jalan, No. Rumah"
            multiline
            required
            error={errors.alamat}
          />

          <View style={styles.row}>
            <View style={[styles.halfWidth, styles.halfSpacing]}>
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

        {/* Data Kesehatan */}
        <FormCard title="Data Kesehatan">

          <FormInput
            label="Riwayat Penyakit"
            value={formData.riwayatPenyakit}
            onChangeText={(text) => updateField('riwayatPenyakit', text)}
            placeholder="Hipertensi, diabetes, jantung, stroke, dll."
            multiline
          />

          <FormInput
            label="Kondisi Kesehatan Saat Ini"
            value={formData.kondisiKesehatanSaatIni}
            onChangeText={(text) => updateField('kondisiKesehatanSaatIni', text)}
            placeholder="Sehat, sakit ringan, butuh perawatan khusus, dll."
            multiline
          />
        </FormCard>

        {/* Kontak Keluarga */}
        <FormCard title="Kontak Keluarga">

          <FormInput
            label="Nama Kontak Keluarga"
            value={formData.namaKontakKeluarga}
            onChangeText={(text) => updateField('namaKontakKeluarga', text)}
            placeholder="Nama keluarga yang dapat dihubungi"
            required
            error={errors.namaKontakKeluarga}
          />

          <FormInput
            label="Nomor Kontak Keluarga"
            value={formData.nomorKontakKeluarga}
            onChangeText={(text) => updateField('nomorKontakKeluarga', text)}
            placeholder="08xxxxxxxxxx"
            keyboardType="phone-pad"
            required
            error={errors.nomorKontakKeluarga}
          />

          <FormPicker
            label="Hubungan dengan Lansia"
            value={formData.hubunganKeluarga}
            onValueChange={(value) => updateField('hubunganKeluarga', value)}
            options={hubunganKeluargaOptions}
          />
        </FormCard>

        {/* Data Tambahan */}
        <FormCard title="Data Tambahan">
          <FormInput
            label="Catatan Tambahan"
            value={formData.catatanTambahan}
            onChangeText={(text) => updateField('catatanTambahan', text)}
            placeholder="Alergi obat, kebutuhan khusus, atau catatan lainnya"
            multiline
          />
        </FormCard>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <FormButton
            title="Batal"
            onPress={handleCancel}
            variant="secondary"
            style={[styles.button, styles.buttonSpacing]}
          />
          <FormButton
            title={isLoading ? "Menyimpan..." : "Simpan"}
            onPress={handleSave}
            disabled={isLoading}
            style={styles.button}
          />
        </View>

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
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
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
  saveButton: {
    backgroundColor: '#45B7D1',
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    flex: 1,
  },
  halfSpacing: {
    marginRight: AppTheme.spacing.md,
  },
  bottomSpacing: {
    height: 32,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginHorizontal: AppTheme.spacing.lg,
    marginTop: AppTheme.spacing.lg,
  },
  button: {
    flex: 1,
  },
  buttonSpacing: {
    marginRight: AppTheme.spacing.md,
  },
});