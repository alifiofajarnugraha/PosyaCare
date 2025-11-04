import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  BABIES: '@posyacare_babies',
  PREGNANT_MOTHERS: '@posyacare_pregnant_mothers',
  ELDERLY: '@posyacare_elderly',
  WEIGHING_RECORDS: '@posyacare_weighing_records',
};

// Types
export interface WeighingRecord {
  id: string;
  babyId: string;
  tanggalTimbang: string;
  beratBadan: number; // dalam kg
  tinggiBadan: number; // dalam cm
  lingkarKepala: number; // dalam cm
  catatan: string;
  petugas: string;
  createdAt: string;
  updatedAt: string;
}

export interface BabyData {
  id: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface PregnantMotherData {
  id: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface ElderlyData {
  id: string;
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
  createdAt: string;
  updatedAt: string;
}

// Generic storage functions
async function saveData<T>(key: string, data: T[]): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
    throw new Error('Failed to save data');
  }
}

async function loadData<T>(key: string): Promise<T[]> {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading data:', error);
    return [];
  }
}

// Baby data functions
export const BabyService = {
  async saveBaby(baby: Omit<BabyData, 'id' | 'createdAt' | 'updatedAt'>): Promise<BabyData> {
    try {
      const babies = await loadData<BabyData>(STORAGE_KEYS.BABIES);
      const newBaby: BabyData = {
        ...baby,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      babies.push(newBaby);
      await saveData(STORAGE_KEYS.BABIES, babies);
      return newBaby;
    } catch (error) {
      console.error('Error saving baby:', error);
      throw error;
    }
  },

  async getBabies(): Promise<BabyData[]> {
    return loadData<BabyData>(STORAGE_KEYS.BABIES);
  },

  async updateBaby(id: string, updates: Partial<BabyData>): Promise<BabyData | null> {
    try {
      const babies = await loadData<BabyData>(STORAGE_KEYS.BABIES);
      const index = babies.findIndex(baby => baby.id === id);
      
      if (index === -1) {
        return null;
      }

      babies[index] = {
        ...babies[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      await saveData(STORAGE_KEYS.BABIES, babies);
      return babies[index];
    } catch (error) {
      console.error('Error updating baby:', error);
      throw error;
    }
  },

  async deleteBaby(id: string): Promise<boolean> {
    try {
      const babies = await loadData<BabyData>(STORAGE_KEYS.BABIES);
      const filteredBabies = babies.filter(baby => baby.id !== id);
      
      await saveData(STORAGE_KEYS.BABIES, filteredBabies);
      return true;
    } catch (error) {
      console.error('Error deleting baby:', error);
      return false;
    }
  },
};

// Pregnant Mother data functions
export const PregnantMotherService = {
  async savePregnantMother(mother: Omit<PregnantMotherData, 'id' | 'createdAt' | 'updatedAt'>): Promise<PregnantMotherData> {
    try {
      const mothers = await loadData<PregnantMotherData>(STORAGE_KEYS.PREGNANT_MOTHERS);
      const newMother: PregnantMotherData = {
        ...mother,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      mothers.push(newMother);
      await saveData(STORAGE_KEYS.PREGNANT_MOTHERS, mothers);
      return newMother;
    } catch (error) {
      console.error('Error saving pregnant mother:', error);
      throw error;
    }
  },

  async getPregnantMothers(): Promise<PregnantMotherData[]> {
    return loadData<PregnantMotherData>(STORAGE_KEYS.PREGNANT_MOTHERS);
  },

  async updatePregnantMother(id: string, updates: Partial<PregnantMotherData>): Promise<PregnantMotherData | null> {
    try {
      const mothers = await loadData<PregnantMotherData>(STORAGE_KEYS.PREGNANT_MOTHERS);
      const index = mothers.findIndex(mother => mother.id === id);
      
      if (index === -1) {
        return null;
      }

      mothers[index] = {
        ...mothers[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      await saveData(STORAGE_KEYS.PREGNANT_MOTHERS, mothers);
      return mothers[index];
    } catch (error) {
      console.error('Error updating pregnant mother:', error);
      throw error;
    }
  },

  async deletePregnantMother(id: string): Promise<boolean> {
    try {
      const mothers = await loadData<PregnantMotherData>(STORAGE_KEYS.PREGNANT_MOTHERS);
      const filteredMothers = mothers.filter(mother => mother.id !== id);
      
      await saveData(STORAGE_KEYS.PREGNANT_MOTHERS, filteredMothers);
      return true;
    } catch (error) {
      console.error('Error deleting pregnant mother:', error);
      return false;
    }
  },
};

// Elderly data functions
export const ElderlyService = {
  async saveElderly(elderly: Omit<ElderlyData, 'id' | 'createdAt' | 'updatedAt'>): Promise<ElderlyData> {
    try {
      const elderlies = await loadData<ElderlyData>(STORAGE_KEYS.ELDERLY);
      const newElderly: ElderlyData = {
        ...elderly,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      elderlies.push(newElderly);
      await saveData(STORAGE_KEYS.ELDERLY, elderlies);
      return newElderly;
    } catch (error) {
      console.error('Error saving elderly:', error);
      throw error;
    }
  },

  async getElderlies(): Promise<ElderlyData[]> {
    return loadData<ElderlyData>(STORAGE_KEYS.ELDERLY);
  },

  async updateElderly(id: string, updates: Partial<ElderlyData>): Promise<ElderlyData | null> {
    try {
      const elderlies = await loadData<ElderlyData>(STORAGE_KEYS.ELDERLY);
      const index = elderlies.findIndex(elderly => elderly.id === id);
      
      if (index === -1) {
        return null;
      }

      elderlies[index] = {
        ...elderlies[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      await saveData(STORAGE_KEYS.ELDERLY, elderlies);
      return elderlies[index];
    } catch (error) {
      console.error('Error updating elderly:', error);
      throw error;
    }
  },

  async deleteElderly(id: string): Promise<boolean> {
    try {
      const elderlies = await loadData<ElderlyData>(STORAGE_KEYS.ELDERLY);
      const filteredElderlies = elderlies.filter(elderly => elderly.id !== id);
      
      await saveData(STORAGE_KEYS.ELDERLY, filteredElderlies);
      return true;
    } catch (error) {
      console.error('Error deleting elderly:', error);
      return false;
    }
  },
};

// Weighing Records Service
export const WeighingService = {
  async getWeighingRecords(): Promise<WeighingRecord[]> {
    return loadData<WeighingRecord>(STORAGE_KEYS.WEIGHING_RECORDS);
  },

  async getWeighingRecordsByBabyId(babyId: string): Promise<WeighingRecord[]> {
    try {
      const records = await loadData<WeighingRecord>(STORAGE_KEYS.WEIGHING_RECORDS);
      return records
        .filter(record => record.babyId === babyId)
        .sort((a, b) => new Date(b.tanggalTimbang).getTime() - new Date(a.tanggalTimbang).getTime());
    } catch (error) {
      console.error('Error getting weighing records by baby ID:', error);
      return [];
    }
  },

  async addWeighingRecord(recordData: Omit<WeighingRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<WeighingRecord> {
    try {
      const records = await loadData<WeighingRecord>(STORAGE_KEYS.WEIGHING_RECORDS);
      
      const newRecord: WeighingRecord = {
        ...recordData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      records.push(newRecord);
      await saveData(STORAGE_KEYS.WEIGHING_RECORDS, records);
      
      return newRecord;
    } catch (error) {
      console.error('Error adding weighing record:', error);
      throw new Error('Failed to add weighing record');
    }
  },

  async updateWeighingRecord(id: string, updateData: Partial<WeighingRecord>): Promise<WeighingRecord | null> {
    try {
      const records = await loadData<WeighingRecord>(STORAGE_KEYS.WEIGHING_RECORDS);
      const recordIndex = records.findIndex(record => record.id === id);
      
      if (recordIndex === -1) {
        return null;
      }

      records[recordIndex] = {
        ...records[recordIndex],
        ...updateData,
        updatedAt: new Date().toISOString(),
      };

      await saveData(STORAGE_KEYS.WEIGHING_RECORDS, records);
      return records[recordIndex];
    } catch (error) {
      console.error('Error updating weighing record:', error);
      return null;
    }
  },

  async deleteWeighingRecord(id: string): Promise<boolean> {
    try {
      const records = await loadData<WeighingRecord>(STORAGE_KEYS.WEIGHING_RECORDS);
      const filteredRecords = records.filter(record => record.id !== id);
      
      await saveData(STORAGE_KEYS.WEIGHING_RECORDS, filteredRecords);
      return true;
    } catch (error) {
      console.error('Error deleting weighing record:', error);
      return false;
    }
  },

  async getLatestWeighingRecord(babyId: string): Promise<WeighingRecord | null> {
    try {
      const records = await this.getWeighingRecordsByBabyId(babyId);
      return records.length > 0 ? records[0] : null;
    } catch (error) {
      console.error('Error getting latest weighing record:', error);
      return null;
    }
  },
};

// Aggregated stats function
export const StatsService = {
  async getStats(): Promise<{ babies: number; pregnantMothers: number; elderlies: number }> {
    try {
      const [babies, pregnantMothers, elderlies] = await Promise.all([
        BabyService.getBabies(),
        PregnantMotherService.getPregnantMothers(),
        ElderlyService.getElderlies(),
      ]);

      return {
        babies: babies.length,
        pregnantMothers: pregnantMothers.length,
        elderlies: elderlies.length,
      };
    } catch (error) {
      console.error('Error getting stats:', error);
      return { babies: 0, pregnantMothers: 0, elderlies: 0 };
    }
  },
};