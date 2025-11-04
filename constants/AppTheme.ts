// Global App Theme untuk PosyaCare
export const AppTheme = {
  // Background colors
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceSecondary: '#f1f5f9',
    
    // Text colors
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textTertiary: '#64748b',
    
    // Brand colors
    primary: '#3b82f6',
    secondary: '#10b981',
    accent: '#f59e0b',
    
    // Data visualization colors
    baby: '#ff8a80',        // Soft coral pink
    pregnant: '#81c784',    // Soft green
    elderly: '#64b5f6',     // Soft blue
    
    // Gradient colors
    babyGradient: '#ffcdd2',    // Very light coral
    pregnantGradient: '#c8e6c9', // Very light green
    elderlyGradient: '#bbdefb',   // Very light blue
    
    // UI colors
    border: '#e2e8f0',
    shadow: '#64748b',
    
    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  
  // Typography
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    h4: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 26,
    },
    body1: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    body2: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 22,
    },
    caption: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 18,
    },
  },
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  // Border radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
  },
  
  // Shadows
  shadows: {
    sm: {
      shadowColor: '#64748b',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#64748b',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    lg: {
      shadowColor: '#64748b',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
  },
  
  // Common component styles
  components: {
    card: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 16,
      shadowColor: '#64748b',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      borderWidth: 1,
      borderColor: '#e2e8f0',
    },
    button: {
      primary: {
        backgroundColor: '#3b82f6',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 20,
      },
      secondary: {
        backgroundColor: '#10b981',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 20,
      },
      accent: {
        backgroundColor: '#f59e0b',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 20,
      },
    },
    input: {
      backgroundColor: '#ffffff',
      borderWidth: 1,
      borderColor: '#e2e8f0',
      borderRadius: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
      fontSize: 16,
      color: '#0f172a',
    },
  },
};

// Common styles yang sering digunakan
export const CommonStyles = {
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
  },
  content: {
    flex: 1,
    padding: AppTheme.spacing.lg,
  },
  scrollContent: {
    padding: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.xxxl,
  },
  header: {
    marginBottom: AppTheme.spacing.xxl,
    paddingTop: AppTheme.spacing.sm,
  },
  section: {
    marginBottom: AppTheme.spacing.xxxl,
  },
  card: AppTheme.components.card,
  title: {
    ...AppTheme.typography.h1,
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.xs,
  },
  subtitle: {
    ...AppTheme.typography.body1,
    color: AppTheme.colors.textSecondary,
  },
  sectionTitle: {
    ...AppTheme.typography.h3,
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.lg,
  },
};