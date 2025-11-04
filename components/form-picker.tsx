import React, { useState } from 'react';
import { FlatList, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';

import { AppTheme } from '@/constants/AppTheme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { IconSymbol } from './ui/icon-symbol';

interface PickerOption {
  label: string;
  value: string;
}

interface FormPickerProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: PickerOption[];
  placeholder?: string;
  required?: boolean;
  error?: string;
}

export function FormPicker({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Pilih...',
  required = false,
  error,
}: FormPickerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const selectedOption = options.find(option => option.value === value);

  const handleSelect = (selectedValue: string) => {
    onValueChange(selectedValue);
    setIsVisible(false);
  };

  // Always use light theme colors for better visibility
  const pickerBackground = AppTheme.colors.surface;
  const pickerBorder = error ? AppTheme.colors.error : AppTheme.colors.border;
  const pickerTextColor = AppTheme.colors.textPrimary;
  const placeholderColor = AppTheme.colors.textSecondary;
  const chevronColor = AppTheme.colors.textTertiary;
  const modalBackground = AppTheme.colors.surface;

  return (
    <ThemedView style={styles.container} lightColor="transparent" darkColor="transparent">
      <ThemedText style={styles.label}>
        {label}
        {required && <ThemedText style={styles.required}> *</ThemedText>}
      </ThemedText>
      
      <TouchableOpacity
        style={[
          styles.picker,
          {
            backgroundColor: pickerBackground,
            borderColor: pickerBorder,
          },
        ]}
        onPress={() => setIsVisible(true)}
      >
        <ThemedText style={[
          styles.pickerText,
          {
            color: selectedOption ? pickerTextColor : placeholderColor,
          },
          !selectedOption && styles.placeholder,
        ]}>
          {selectedOption ? selectedOption.label : placeholder}
        </ThemedText>
        <IconSymbol name="chevron.right" size={20} color={chevronColor} />
      </TouchableOpacity>

      {error && (
        <ThemedText style={styles.errorText}>{error}</ThemedText>
      )}

      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsVisible(false)}
        >
          <View
            style={[
              styles.modalContent,
              { backgroundColor: modalBackground },
            ]}
          >
            <ThemedText style={styles.modalTitle}>{label}</ThemedText>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === value && styles.selectedOption
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <ThemedText style={[
                    styles.optionText,
                    item.value === value && styles.selectedOptionText
                  ]}>
                    {item.label}
                  </ThemedText>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: AppTheme.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.sm,
  },
  required: {
    color: AppTheme.colors.error,
  },
  picker: {
    ...AppTheme.components.input,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingVertical: AppTheme.spacing.md,
  },
  pickerText: {
    fontSize: 16,
    flex: 1,
  },
  placeholder: {
    opacity: 0.7,
  },
  errorText: {
    color: AppTheme.colors.error,
    fontSize: 14,
    marginTop: AppTheme.spacing.xs,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: AppTheme.borderRadius.xl,
    borderTopRightRadius: AppTheme.borderRadius.xl,
    paddingTop: AppTheme.spacing.xl,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.xl,
    maxHeight: '65%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.md,
  },
  option: {
    paddingVertical: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  selectedOption: {
    backgroundColor: AppTheme.colors.surfaceSecondary,
  },
  optionText: {
    fontSize: 16,
    color: AppTheme.colors.textPrimary,
  },
  selectedOptionText: {
    color: AppTheme.colors.primary,
    fontWeight: '600',
  },
});