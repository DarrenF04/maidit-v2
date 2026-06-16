import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../constants/theme';
import { useWelcomeViewModel } from '../../../viewmodels/useWelcomeViewModel';
import WelcomeIllustration from './WelcomeIllustration';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const { handleDomesticHelper, handleHomeowner, handleSignIn } = useWelcomeViewModel();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.container}>

        {/* ── Top decorative blobs ── */}
        <View style={styles.blobTopRight} />
        <View style={styles.blobBottomLeft} />

        {/* ── Illustration ── */}
        <View style={styles.illustrationWrapper}>
          <WelcomeIllustration
            width={width * 0.82}
            height={height * 0.29}
          />
        </View>

        {/* ── Text block ── */}
        <View style={styles.textBlock}>
          <Text style={styles.title}>Welcome to MAIDit</Text>
          <Text style={styles.subtitle}>
            Find trusted help or the right{'\n'}home to work in.
          </Text>
        </View>

        {/* ── Buttons ── */}
        <View style={styles.buttonsBlock}>
          {/* Primary — Domestic Helper */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleDomesticHelper}
            style={styles.primaryBtnWrapper}
          >
            <LinearGradient
              colors={[Colors.gradientStart, Colors.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnLabel}>I am looking for work</Text>
              <Text style={styles.primaryBtnSub}>Domestic Helper</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Secondary — Homeowner */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleHomeowner}
            style={styles.secondaryBtnWrapper}
          >
            <LinearGradient
              colors={[Colors.accent, Colors.gradientStart]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryBtnLabel}>I want to hire help</Text>
              <Text style={styles.secondaryBtnSub}>Homeowner</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* ── Sign In link ── */}
        <TouchableOpacity
          onPress={handleSignIn}
          activeOpacity={0.7}
          style={styles.signInRow}
        >
          <Text style={styles.signInText}>
            Already have an account?{' '}
            <Text style={styles.signInLink}>Sign In</Text>
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['2xl'],
    overflow: 'hidden',
  },

  // ── Decorative background blobs ──
  blobTopRight: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.primary,
    opacity: 0.07,
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.accent,
    opacity: 0.06,
  },

  // ── Illustration ──
  illustrationWrapper: {
    marginBottom: Spacing['2xl'],
    alignItems: 'center',
  },

  // ── Text ──
  textBlock: {
    alignItems: 'center',
    marginBottom: Spacing['3xl'],
  },
  title: {
    fontSize: Typography['2xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },

  // ── Buttons ──
  buttonsBlock: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },

  primaryBtnWrapper: {
    borderRadius: Radius.xl,
    ...Shadow.md,
  },
  primaryBtn: {
    borderRadius: Radius.xl,
    paddingVertical: Spacing.base,
    alignItems: 'center',
  },
  primaryBtnLabel: {
    color: Colors.white,
    fontSize: Typography.md,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  primaryBtnSub: {
    color: Colors.white,
    fontSize: Typography.xs,
    opacity: 0.82,
    marginTop: 2,
    fontWeight: '500',
  },

  secondaryBtnWrapper: {
    borderRadius: Radius.xl,
    ...Shadow.lg,
  },
  secondaryBtn: {
    borderRadius: Radius.xl,
    paddingVertical: Spacing.base,
    alignItems: 'center',
  },
  secondaryBtnLabel: {
    color: Colors.white,
    fontSize: Typography.md,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  secondaryBtnSub: {
    color: Colors.white,
    fontSize: Typography.xs,
    opacity: 0.82,
    marginTop: 2,
    fontWeight: '500',
  },

  // ── Sign In ──
  signInRow: {
    paddingVertical: Spacing.sm,
  },
  signInText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  signInLink: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
