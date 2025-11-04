import { AppTheme } from '@/constants/AppTheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface DetailItemProps {
  label: string;
  value: string;
  isLast?: boolean;
}

export function DetailItem({ label, value, isLast = false }: DetailItemProps) {
  return (
    <ThemedView style={[styles.detailItem, isLast && styles.lastItem]}>
      <ThemedText style={styles.detailLabel}>{label}:</ThemedText>
      <ThemedText style={styles.detailValue}>{value}</ThemedText>
    </ThemedView>
  );
}

// Modern Detail Container
interface DetailContainerProps {
  children: React.ReactNode;
  style?: any;
}

export function DetailContainer({ children, style }: DetailContainerProps) {
  return (
    <View style={[styles.detailContainer, style]}>
      <LinearGradient
        colors={[AppTheme.colors.background, AppTheme.colors.surfaceSecondary]}
        style={styles.backgroundGradient}
      />
      {children}
    </View>
  );
}

// Modern Detail Card
interface DetailCardProps {
  children: React.ReactNode;
  title?: string;
  icon?: string;
  style?: any;
}

export function DetailCard({ children, title, icon, style }: DetailCardProps) {
  return (
    <View style={[styles.detailCard, style]}>
      {title && (
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            {icon && <Text style={styles.cardIcon}>{icon}</Text>}
            <Text style={styles.cardTitle}>{title}</Text>
          </View>
        </View>
      )}
      <View style={styles.cardContent}>
        {children}
      </View>
    </View>
  );
}

// Modern Detail Field
interface DetailFieldProps {
  label: string;
  value: string | number;
  icon?: string;
  style?: any;
}

export function DetailField({ label, value, icon, style }: DetailFieldProps) {
  const displayValue = value?.toString() || '-';
  
  return (
    <View style={[styles.fieldContainer, style]}>
      <View style={styles.fieldHeader}>
        {icon && <Text style={styles.fieldIcon}>{icon}</Text>}
        <Text style={styles.fieldLabel}>{label}</Text>
      </View>
      <Text style={styles.fieldValue}>{displayValue}</Text>
    </View>
  );
}

// Status Badge
interface StatusBadgeProps {
  status: string;
  type?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
}

export function StatusBadge({ status, type = 'neutral' }: StatusBadgeProps) {
  const getBadgeColors = () => {
    switch (type) {
      case 'success':
        return { bg: '#dcfce7', border: '#16a34a', text: '#166534' };
      case 'warning':
        return { bg: '#fef3c7', border: '#d97706', text: '#92400e' };
      case 'error':
        return { bg: '#fecaca', border: '#dc2626', text: '#991b1b' };
      case 'info':
        return { bg: '#dbeafe', border: '#2563eb', text: '#1e40af' };
      default:
        return { bg: AppTheme.colors.surfaceSecondary, border: AppTheme.colors.border, text: AppTheme.colors.textPrimary };
    }
  };

  const colors = getBadgeColors();

  return (
    <View style={[
      styles.statusBadge,
      { backgroundColor: colors.bg, borderColor: colors.border }
    ]}>
      <Text style={[styles.badgeText, { color: colors.text }]}>
        {status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  detailItem: {
    marginBottom: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
  },
  // Modern styles
  detailContainer: {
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
  detailCard: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    margin: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.md,
    shadowColor: AppTheme.colors.textPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: AppTheme.colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  cardContent: {
    // Content spacing handled by children
  },
  fieldContainer: {
    marginBottom: AppTheme.spacing.lg,
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.sm,
  },
  fieldIcon: {
    fontSize: 16,
    marginRight: AppTheme.spacing.xs,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: AppTheme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: 16,
    color: AppTheme.colors.textPrimary,
    lineHeight: 24,
    fontWeight: '400',
  },
  statusBadge: {
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.sm,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '600',
  },
});