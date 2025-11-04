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
import { BabyService } from '../../services/dataService';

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

export default function EditBabyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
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

  useEffect(() => {
    loadBabyData();
  }, [id]);

  const loadBabyData = async () => {
    try {
      const babies = await BabyService.getBabies();
      const baby = babies.find(b => b.id === id);
      
      if (baby) {
        setFormData({
          namaLengkap: baby.namaLengkap,
          jenisKelamin: baby.jenisKelamin,
          tempatLahir: baby.tempatLahir,
          tanggalLahir: baby.tanggalLahir,
          namaAyah: baby.namaAyah || '',
          namaIbu: baby.namaIbu,
          golonganDarah: baby.golonganDarah || '',
          beratLahir: baby.beratLahir,
          panjangLahir: baby.panjangLahir,
          alamat: baby.alamat,
          rt: baby.rt || '',
          rw: baby.rw || '',
          kelurahan: baby.kelurahan || '',
          kecamatan: baby.kecamatan || '',
          noKartuKeluarga: baby.noKartuKeluarga || '',
          catatan: baby.catatan || '',
        });
      }
    } catch (error) {
      console.error('Error loading baby data:', error);
      Alert.alert('Error', 'Gagal memuat data bayi');
    } finally {
      setIsLoadingData(false);
    }
  };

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
        await BabyService.updateBaby(id!, formData);
        
        // Show success notification with options
        Alert.alert(
          'Berhasil Diupdate',
          `Data bayi "${formData.namaLengkap}" berhasil diperbarui!`,
          [
            {
              text: 'Lihat Detail',
              onPress: () => {
                router.back(); // Close current edit screen
                setTimeout(() => {
                  router.push(`/detail-baby/${id}`);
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
      {/* Modern Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Edit Data Bayi
        </ThemedText>
        <TouchableOpacity 
          onPress={handleSave} 
          style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
          disabled={isLoading}
        >
          <ThemedText style={styles.saveButtonText}>
            {isLoading ? 'Menyimpan...' : 'Simpan'}
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={[AppTheme.colors.baby, '#FF9999']}
          style={styles.heroCard}
        >
          <IconSymbol name="person.crop.circle" size={48} color="#fff" />
          <Text style={styles.heroTitle}>Edit Data Bayi</Text>
          <Text style={styles.heroSubtitle}>Perbarui informasi bayi</Text>
        </LinearGradient>

        {/* Data Pribadi */}
        <FormCard title="Data Pribadi Bayi">
          <FormInput
            label="Nama Lengkap"
            value={formData.namaLengkap}
            onChangeText={(text) => updateField('namaLengkap', text)}
            placeholder="Masukkan nama lengkap bayi"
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

          <FormPicker
            label="Golongan Darah"
            value={formData.golonganDarah}
            onValueChange={(value) => updateField('golonganDarah', value)}
            options={golonganDarahOptions}
          />

          <FormInput
            label="Tempat Lahir"
            value={formData.tempatLahir}
            onChangeText={(text) => updateField('tempatLahir', text)}
            placeholder="Contoh: Jakarta"
            required
            error={errors.tempatLahir}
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
        <FormCard title="Data Kelahiran">
          <FormInput
            label="Berat Lahir (kg)"
            value={formData.beratLahir}
            onChangeText={(text) => updateField('beratLahir', text)}
            placeholder="Contoh: 3.2"
            keyboardType="numeric"
            required
            error={errors.beratLahir}
          />

          <FormInput
            label="Panjang Lahir (cm)"
            value={formData.panjangLahir}
            onChangeText={(text) => updateField('panjangLahir', text)}
            placeholder="Contoh: 50"
            keyboardType="numeric"
            required
            error={errors.panjangLahir}
          />
        </FormCard>

        {/* Data Orang Tua */}
        <FormCard title="Data Orang Tua">
          <FormInput
            label="Nama Ayah"
            value={formData.namaAyah}
            onChangeText={(text) => updateField('namaAyah', text)}
            placeholder="Masukkan nama ayah"
          />

          <FormInput
            label="Nama Ibu"
            value={formData.namaIbu}
            onChangeText={(text) => updateField('namaIbu', text)}
            placeholder="Masukkan nama ibu"
            required
            error={errors.namaIbu}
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

        {/* Data Tambahan */}
        <FormCard title="Data Tambahan">
          <FormInput
            label="Nomor Kartu Keluarga"
            value={formData.noKartuKeluarga}
            onChangeText={(text) => updateField('noKartuKeluarga', text)}
            placeholder="16 digit nomor KK"
            keyboardType="numeric"
          />

          <FormInput
            label="Catatan"
            value={formData.catatan}
            onChangeText={(text) => updateField('catatan', text)}
            placeholder="Riwayat kesehatan awal atau catatan lainnya"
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
    backgroundColor: '#FF6B6B',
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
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
});