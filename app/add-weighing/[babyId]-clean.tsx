import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FormButton, FormCard, FormContainer, FormInput } from '../../components/form-components';
import { FormDatePicker } from '../../components/form-date-picker';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { IconSymbol } from '../../components/ui/icon-symbol';
import { AppTheme } from '../../constants/AppTheme';
import { BabyService, WeighingService } from '../../services/dataService';

interface WeighingFormData {
  tanggalTimbang: string;
  beratBadan: string;
  tinggiBadan: string;
  lingkarKepala: string;
  catatan: string;
  petugas: string;
}

export default function AddWeighingScreen() {
  const { babyId } = useLocalSearchParams<{ babyId: string }>();
  const [babyName, setBabyName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<WeighingFormData>({
    tanggalTimbang: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric'
    }).replace(/\//g, '/'), // Today's date in DD/MM/YYYY format
    beratBadan: '',
    tinggiBadan: '',
    lingkarKepala: '',
    catatan: '',
    petugas: '',
  });

  useEffect(() => {
    loadBabyName();
  }, [babyId]);

  const loadBabyName = async () => {
    try {
      if (babyId) {
        const babies = await BabyService.getBabies();
        const baby = babies.find(item => item.id === babyId);

        if (baby) {
          setBabyName(baby.namaLengkap);
        }
      }
    } catch (error) {
      console.error('Error loading baby name:', error);
    }
  };

  const updateField = (field: keyof WeighingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const { [field]: _removed, ...rest } = prev;
        return rest;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.tanggalTimbang.trim()) {
      newErrors.tanggalTimbang = 'Tanggal timbang harus diisi';
    }

    if (!formData.beratBadan.trim()) {
      newErrors.beratBadan = 'Berat badan harus diisi';
    } else if (isNaN(Number(formData.beratBadan)) || Number(formData.beratBadan) <= 0) {
      newErrors.beratBadan = 'Berat badan harus berupa angka positif';
    }

    if (!formData.tinggiBadan.trim()) {
      newErrors.tinggiBadan = 'Tinggi badan harus diisi';
    } else if (isNaN(Number(formData.tinggiBadan)) || Number(formData.tinggiBadan) <= 0) {
      newErrors.tinggiBadan = 'Tinggi badan harus berupa angka positif';
    }

    if (!formData.lingkarKepala.trim()) {
      newErrors.lingkarKepala = 'Lingkar kepala harus diisi';
    } else if (isNaN(Number(formData.lingkarKepala)) || Number(formData.lingkarKepala) <= 0) {
      newErrors.lingkarKepala = 'Lingkar kepala harus berupa angka positif';
    }

    if (!formData.petugas.trim()) {
      newErrors.petugas = 'Nama petugas harus diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      setIsLoading(true);
      try {
        await WeighingService.addWeighingRecord({
          ...formData,
          babyId: babyId!,
          beratBadan: Number(formData.beratBadan),
          tinggiBadan: Number(formData.tinggiBadan),
          lingkarKepala: Number(formData.lingkarKepala),
        });

        Alert.alert(
          'Berhasil',
          `Data timbangan untuk ${babyName} berhasil disimpan!`,
          [
            {
              text: 'Lihat Detail',
              onPress: () => {
                router.back();
                setTimeout(() => {
                  router.push(`/detail-baby/${babyId}`);
                }, 200);
              },
            },
            {
              text: 'Tambah Lagi',
              onPress: () => {
                setFormData({
                  tanggalTimbang: new Date().toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: '2-digit', 
                    year: 'numeric'
                  }).replace(/\//g, '/'),
                  beratBadan: '',
                  tinggiBadan: '',
                  lingkarKepala: '',
                  catatan: '',
                  petugas: formData.petugas, // Keep petugas name
                });
                setErrors({});
              },
            },
          ],
          { cancelable: false }
        );
      } catch (error) {
        console.error('Save error:', error);
        Alert.alert('Error', 'Gagal menyimpan data timbangan');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCancel = () => {
    const hasChanges = Object.values(formData).some(value => 
      value !== '' && value !== new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit', 
        year: 'numeric'
      }).replace(/\//g, '/')
    );

    if (hasChanges) {
      Alert.alert(
        'Batalkan',
        'Yakin ingin membatalkan? Data yang dimasukkan akan hilang.',
        [
          { text: 'Tidak', style: 'cancel' },
          { text: 'Ya', onPress: () => router.back() },
        ]
      );
    } else {
      router.back();
    }
  };

  return (
    <FormContainer>
      {/* Modern Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left.forwardslash.chevron.right" size={24} color={AppTheme.colors.surface} />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.headerTitle}>
          Tambah Data Timbangan
        </ThemedText>
        <ThemedView style={styles.headerSpacer} />
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={[AppTheme.colors.baby, '#FF9999']}
          style={styles.heroCard}
        >
          <IconSymbol name="scalemass" size={48} color="#fff" />
          <Text style={styles.heroTitle}>Data Timbangan</Text>
          <Text style={styles.heroSubtitle}>untuk: {babyName}</Text>
        </LinearGradient>

        {/* Data Pengukuran */}
        <FormCard title="Data Pengukuran">
          <FormDatePicker
            label="Tanggal Timbang"
            value={formData.tanggalTimbang}
            onChange={(date) => updateField('tanggalTimbang', date)}
            required
            error={errors.tanggalTimbang}
            minYear={new Date().getFullYear() - 5}
            maxYear={new Date().getFullYear()}
          />

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <FormInput
                label="Berat Badan (kg)"
                value={formData.beratBadan}
                onChangeText={(text) => updateField('beratBadan', text)}
                placeholder="Contoh: 3.5"
                keyboardType="numeric"
                required
                error={errors.beratBadan}
              />
            </View>
            <View style={styles.halfWidth}>
              <FormInput
                label="Tinggi Badan (cm)"
                value={formData.tinggiBadan}
                onChangeText={(text) => updateField('tinggiBadan', text)}
                placeholder="Contoh: 50.5"
                keyboardType="numeric"
                required
                error={errors.tinggiBadan}
              />
            </View>
          </View>

          <FormInput
            label="Lingkar Kepala (cm)"
            value={formData.lingkarKepala}
            onChangeText={(text) => updateField('lingkarKepala', text)}
            placeholder="Contoh: 35.0"
            keyboardType="numeric"
            required
            error={errors.lingkarKepala}
          />
        </FormCard>

        {/* Data Tambahan */}
        <FormCard title="Data Tambahan">
          <FormInput
            label="Nama Petugas Kesehatan"
            value={formData.petugas}
            onChangeText={(text) => updateField('petugas', text)}
            placeholder="Masukkan nama petugas"
            required
            error={errors.petugas}
          />

          <FormInput
            label="Catatan tambahan atau observasi khusus"
            value={formData.catatan}
            onChangeText={(text) => updateField('catatan', text)}
            placeholder="Opsional: catatan khusus dari petugas"
            multiline
          />
        </FormCard>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <FormButton
            title="Batal"
            onPress={handleCancel}
            variant="secondary"
            style={styles.button}
          />
          <FormButton
            title={isLoading ? "Menyimpan..." : "Simpan"}
            onPress={handleSave}
            disabled={isLoading}
            style={styles.button}
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </FormContainer>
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
  row: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
    marginHorizontal: AppTheme.spacing.lg,
    marginTop: AppTheme.spacing.lg,
  },
  button: {
    flex: 1,
  },
  bottomSpacing: {
    height: AppTheme.spacing.xl,
  },
});