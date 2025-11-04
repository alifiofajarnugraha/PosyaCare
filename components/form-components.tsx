import { AppTheme } from '@/constants/AppTheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleProp, StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';

// Form Container Component
interface FormContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function FormContainer({ children, style }: FormContainerProps) {
  return (
    <View style={[styles.formContainer, style]}>
      <LinearGradient
        colors={[AppTheme.colors.background, AppTheme.colors.surfaceSecondary]}
        style={styles.backgroundGradient}
      />
      {children}
    </View>
  );
}

// Form Card Component
interface FormCardProps {
  children: React.ReactNode;
  title?: string;
  icon?: string;
  style?: ViewStyle;
}

export function FormCard({ children, title, icon, style }: FormCardProps) {
  return (
    <View style={[styles.formCard, style]}>
      {title && (
        <View style={styles.cardHeader}>
          {icon && <Text style={styles.cardIcon}>{icon}</Text>}
          <Text style={styles.cardTitle}>{title}</Text>
        </View>
      )}
      {children}
    </View>
  );
}

// Form Input Component
interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  required?: boolean;
  error?: string;
  icon?: string;
  style?: ViewStyle;
}

export function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType = 'default',
  required = false,
  error,
  icon,
  style
}: FormInputProps) {
  return (
    <View style={[styles.inputContainer, style]}>
      <View style={styles.labelContainer}>
        {icon && <Text style={styles.inputIcon}>{icon}</Text>}
        <Text style={styles.inputLabel}>
          {label} {required && <Text style={styles.required}>*</Text>}
        </Text>
      </View>
      <TextInput
        style={[
          styles.textInput,
          multiline && styles.multilineInput,
          error && styles.inputError
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={AppTheme.colors.textTertiary}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

// Form Button Component
interface FormButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  style?: StyleProp<ViewStyle>;
}

export function FormButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
  style
}: FormButtonProps) {
  const getButtonColors = (): [string, string] => {
    switch (variant) {
      case 'primary':
        return [AppTheme.colors.primary, '#6B46C1'];
      case 'secondary':
        return [AppTheme.colors.secondary, '#EC4899'];
      case 'accent':
        return [AppTheme.colors.accent, '#F59E0B'];
      case 'outline':
        return [AppTheme.colors.surface, AppTheme.colors.surface];
      default:
        return [AppTheme.colors.primary, '#6B46C1'];
    }
  };

  const colors = getButtonColors();
  const disabledColors: [string, string] = [AppTheme.colors.textTertiary, AppTheme.colors.textTertiary];

  const combinedStyles: StyleProp<ViewStyle> = [
    styles.button,
    disabled ? styles.buttonDisabled : null,
    style,
  ];

  return (
    <TouchableOpacity
      style={combinedStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={disabled ? disabledColors : colors}
        style={styles.buttonGradient}
      >
        <View style={styles.buttonContent}>
          {icon && <Text style={styles.buttonIcon}>{icon}</Text>}
          <Text style={[
            styles.buttonText,
            variant === 'outline' && styles.outlineButtonText,
            disabled && styles.buttonTextDisabled
          ]}>
            {loading ? 'Loading...' : title}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// Form Section Component
interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  collapsible?: boolean;
}

export function FormSection({ title, children, collapsible = false }: FormSectionProps) {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>
        {children}
      </View>
    </View>
  );
}

// Info Card Component
interface InfoCardProps {
  type: 'info' | 'warning' | 'success' | 'error';
  title?: string;
  message: string;
  icon?: string;
}

export function InfoCard({ type, title, message, icon }: InfoCardProps) {
  const getCardColors = () => {
    switch (type) {
      case 'info':
        return { bg: '#dbeafe', border: AppTheme.colors.info, text: '#1e40af' };
      case 'warning':
        return { bg: '#fef3c7', border: AppTheme.colors.warning, text: '#92400e' };
      case 'success':
        return { bg: '#dcfce7', border: AppTheme.colors.success, text: '#166534' };
      case 'error':
        return { bg: '#fecaca', border: AppTheme.colors.error, text: '#991b1b' };
      default:
        return { bg: '#dbeafe', border: AppTheme.colors.info, text: '#1e40af' };
    }
  };

  const colors = getCardColors();

  return (
    <View style={[styles.infoCard, { backgroundColor: colors.bg, borderColor: colors.border }]}>
      <View style={styles.infoCardContent}>
        {icon && <Text style={styles.infoCardIcon}>{icon}</Text>}
        <View style={styles.infoCardText}>
          {title && <Text style={[styles.infoCardTitle, { color: colors.text }]}>{title}</Text>}
          <Text style={[styles.infoCardMessage, { color: colors.text }]}>{message}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    position: 'relative',
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  formCard: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    margin: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.md,
    ...AppTheme.shadows.md,
    borderWidth: 1,
    borderColor: AppTheme.colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: AppTheme.spacing.sm,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: AppTheme.colors.textPrimary,
  },
  inputContainer: {
    marginBottom: AppTheme.spacing.lg,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.sm,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: AppTheme.spacing.xs,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: AppTheme.colors.textPrimary,
  },
  required: {
    color: AppTheme.colors.error,
  },
  textInput: {
    ...AppTheme.components.input,
    fontSize: 16,
    minHeight: 48,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: AppTheme.spacing.md,
  },
  inputError: {
    borderColor: AppTheme.colors.error,
    borderWidth: 2,
  },
  errorText: {
    color: AppTheme.colors.error,
    fontSize: 14,
    marginTop: AppTheme.spacing.xs,
    fontWeight: '500',
  },
  button: {
    borderRadius: AppTheme.borderRadius.md,
    overflow: 'hidden',
    ...AppTheme.shadows.sm,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonGradient: {
    paddingVertical: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.xl,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    fontSize: 18,
    marginRight: AppTheme.spacing.sm,
  },
  buttonText: {
    color: AppTheme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  outlineButtonText: {
    color: AppTheme.colors.primary,
  },
  buttonTextDisabled: {
    color: AppTheme.colors.surface,
  },
  sectionContainer: {
    marginBottom: AppTheme.spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  sectionContent: {
    paddingHorizontal: AppTheme.spacing.lg,
  },
  infoCard: {
    borderRadius: AppTheme.borderRadius.md,
    padding: AppTheme.spacing.md,
    margin: AppTheme.spacing.lg,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  infoCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoCardIcon: {
    fontSize: 20,
    marginRight: AppTheme.spacing.sm,
  },
  infoCardText: {
    flex: 1,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: AppTheme.spacing.xs,
  },
  infoCardMessage: {
    fontSize: 14,
    lineHeight: 20,
  },
});