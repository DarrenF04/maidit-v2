// ─────────────────────────────────────────────
//  MAIDit — Theme Configuration
// ─────────────────────────────────────────────

export const Colors = {
  // Primary palette
  primary: '#7B2FBE',       // Deep violet
  primaryDark: '#5C1F9A',
  primaryLight: '#A855F7',

  // Accent / CTA
  accent: '#E91E8C',        // Hot pink (matches design CTAs)
  accentLight: '#F472B6',

  // Gradient stops
  gradientStart: '#7B2FBE',
  gradientEnd: '#E91E8C',

  // Neutrals
  white: '#FFFFFF',
  offWhite: '#F9F5FF',
  surface: '#F3E8FF',
  border: '#E9D5FF',
  placeholder: '#9CA3AF',
  textMuted: '#6B7280',
  textSecondary: '#374151',
  textPrimary: '#111827',

  // Status
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',

  // Background
  background: '#FFFFFF',
  backgroundDark: '#0F0A1E',
};

export const Typography = {
  // Font families (Expo uses system fonts; swap with expo-google-fonts if needed)
  fontRegular: 'System',
  fontMedium: 'System',
  fontSemiBold: 'System',
  fontBold: 'System',

  // Scale
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 34,
  '4xl': 40,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const Radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  '2xl': 28,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 5,
  },
  lg: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
};
