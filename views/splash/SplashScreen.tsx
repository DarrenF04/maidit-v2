import React from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
  
} from 'react-native';
import { useSplashViewModel } from '../../viewmodels/useSplashViewModel';
import { Colors, Typography, Spacing } from '../../constants/theme';

const { width } = Dimensions.get('window');
const LOGO_SIZE = width * 0.38;

export default function SplashScreen() {
  const { logoOpacity, logoScale, taglineOpacity, taglineY } =
    useSplashViewModel();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Soft background glow */}
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      {/* Logo area */}
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <Image
  source={require('../../assets/images/maidit-logo.jpeg')}
  style={styles.logoImage}
/>

    
      </Animated.View>

      {/* Tagline */}
      <Animated.View
        style={[
          styles.taglineContainer,
          {
            opacity: taglineOpacity,
            transform: [{ translateY: taglineY }],
          },
        ]}
      >
        <View style={styles.taglineLine} />
        <Text style={styles.tagline}>Trusted help. Happy homes.</Text>
        <View style={styles.taglineLine} />
      </Animated.View>

      {/* Footer dot indicator
      <Animated.View style={[styles.footer, { opacity: taglineOpacity }]}>
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
      </Animated.View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Ambient glow blobs
  glowTop: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: Colors.primaryLight,
    opacity: 0.07,
  },
  glowBottom: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: Colors.accent,
    opacity: 0.06,
  },

  // Logo
  logoContainer: {
    alignItems: 'center',
    gap: Spacing.base,
  },
  logoMark: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  // Simple geometric house
  houseRoof: {
    width: LOGO_SIZE * 0.72,
    height: LOGO_SIZE * 0.36,
    backgroundColor: Colors.primary,
    borderRadius: 6,
    transform: [{ rotate: '-45deg' }, { scaleX: 1.2 }],
    position: 'absolute',
    top: LOGO_SIZE * 0.04,
    zIndex: 1,
    // Clip to triangle shape via overflow
    overflow: 'hidden',
  },
  houseBody: {
    position: 'absolute',
    bottom: LOGO_SIZE * 0.06,
    width: LOGO_SIZE * 0.62,
    height: LOGO_SIZE * 0.48,
    backgroundColor: Colors.primary,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingTop: Spacing.sm,
  },

  // Broom stripes inside house
  broomLine: {
    width: '50%',
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 2,
    alignSelf: 'center',
  },
  broomLine2: {
    width: '38%',
    opacity: 0.5,
  },
  broomLine3: {
    width: '28%',
    opacity: 0.3,
  },

  // Sparkle dots
  sparkle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
  sparkleTopRight: {
    top: LOGO_SIZE * 0.06,
    right: LOGO_SIZE * 0.06,
  },
  sparkleBottomLeft: {
    bottom: LOGO_SIZE * 0.12,
    left: LOGO_SIZE * 0.08,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.primaryLight,
  },

  // Wordmark
  wordmark: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: Typography['3xl'] + 2,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  logoTextAccent: {
    color: Colors.accent,
    fontWeight: '900',
  },
  logoImage: {
  width: 420,
  height: 420,
  resizeMode: 'contain',
},

  // Tagline
  taglineContainer: {
    marginTop: Spacing['2xl'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing['2xl'],
  },
  taglineLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  tagline: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: '500',
    letterSpacing: 0.4,
    textAlign: 'center',
  },

  // Footer dots
  footer: {
    position: 'absolute',
    bottom: 60,
    flexDirection: 'row',
    gap: Spacing.xs + 2,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
});
