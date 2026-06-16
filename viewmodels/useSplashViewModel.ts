import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { router } from 'expo-router';

/**
 * SplashViewModel
 *
 * Handles:
 * - Logo fade-in animation (0 → 1 over 900ms)
 * - Tagline fade-in with a slight delay (400ms after logo)
 * - Auto-navigate to /welcome after 3s total
 */
export function useSplashViewModel() {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineY = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    // Logo: fade + subtle scale-up
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 900,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();

    // Tagline: fade + slide up, after logo appears
    Animated.parallel([
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 700,
        delay: 700,
        useNativeDriver: true,
      }),
      Animated.timing(taglineY, {
        toValue: 0,
        duration: 700,
        delay: 700,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate after 3s
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return { logoOpacity, logoScale, taglineOpacity, taglineY };
}
