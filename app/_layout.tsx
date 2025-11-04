import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Custom theme untuk PosyaCare
const PosyaCareTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#f8fafc',
    card: '#ffffff',
    text: '#0f172a',
    border: '#e2e8f0',
    notification: '#3b82f6',
    primary: '#3b82f6',
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={PosyaCareTheme}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f8fafc',
          },
          headerTintColor: '#0f172a',
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        
        {/* Baby related screens */}
        <Stack.Screen 
          name="add-baby" 
          options={{ 
            title: 'Tambah Bayi/Balita',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="edit-baby/[id]" 
          options={{ 
            title: 'Edit Bayi/Balita',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="detail-baby/[id]" 
          options={{ 
            title: 'Detail Bayi/Balita',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="add-weighing/[babyId]" 
          options={{ 
            title: 'Tambah Data Timbang',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="weighing-history/[babyId]" 
          options={{ 
            title: 'Riwayat Penimbangan',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        
        {/* Pregnant mother related screens */}
        <Stack.Screen 
          name="add-pregnant-mother" 
          options={{ 
            title: 'Tambah Ibu Hamil',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="edit-pregnant-mother/[id]" 
          options={{ 
            title: 'Edit Ibu Hamil',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="detail-pregnant-mother/[id]" 
          options={{ 
            title: 'Detail Ibu Hamil',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        
        {/* Elderly related screens */}
        <Stack.Screen 
          name="add-elderly" 
          options={{ 
            title: 'Tambah Lansia',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="edit-elderly/[id]" 
          options={{ 
            title: 'Edit Lansia',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
        <Stack.Screen 
          name="detail-elderly/[id]" 
          options={{ 
            title: 'Detail Lansia',
            headerStyle: { backgroundColor: '#ffffff' },
          }} 
        />
      </Stack>
      <StatusBar style="dark" backgroundColor="#f8fafc" />
    </ThemeProvider>
  );
}
