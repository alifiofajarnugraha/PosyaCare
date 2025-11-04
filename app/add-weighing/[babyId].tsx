import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
      const babies = await BabyService.getBabies();
      const baby = babies.find(b => b.id === babyId);
      if (baby) {
        setBabyName(baby.namaLengkap);
      }
    } catch (error) {
      console.error('Error loading baby name:', error);
    }
  };

  const updateField = (field: keyof WeighingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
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
          babyId: babyId!,
          tanggalTimbang: formData.tanggalTimbang,
          beratBadan: Number(formData.beratBadan),
          tinggiBadan: Number(formData.tinggiBadan),
          lingkarKepala: Number(formData.lingkarKepala),
          catatan: formData.catatan,
          petugas: formData.petugas,
        });

        // Show success notification
        if (Platform.OS === 'web') {
          alert(`Berhasil! Data timbangan untuk "${babyName}" berhasil disimpan!`);
          router.back();
        } else {
          Alert.alert(
            'Berhasil',
            `Data timbangan untuk "${babyName}" berhasil disimpan!`,
            [
              {
                text: 'OK',
                onPress: () => {
                  router.back();
                }
              }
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
    if (Platform.OS === 'web') {
      const confirmCancel = window.confirm('Yakin ingin membatalkan? Data yang sudah diisi akan hilang.');
      if (confirmCancel) {
        router.back();
      }
    } else {
      Alert.alert(
        'Batalkan',
        'Yakin ingin membatalkan? Data yang sudah diisi akan hilang.',
        [
          { text: 'Tidak', style: 'cancel' },
          { text: 'Ya', onPress: () => router.back() },
        ]
      );
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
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
  container: {
    flex: 1,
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
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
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
    color: '#45B7D1',
  },
  babyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  textArea: {
    height: 80,
    paddingTop: 10,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#45B7D1',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  bottomSpacing: {
    height: 32,
  },
  // Modern styles additions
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
  button: {
    flex: 1,
  },
});