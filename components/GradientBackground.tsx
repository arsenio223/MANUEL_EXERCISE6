import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';

interface GradientBackgroundProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function GradientBackground({ children, variant = 'primary' }: GradientBackgroundProps) {
  const { theme, currentTheme } = useThemeStore();
  const isDark = currentTheme === 'dark';

  const gradients = {
    primary: isDark 
      ? ['#0F172A', '#1E293B'] as const
      : ['#F8F9FF', '#F0F2FE'] as const,
    secondary: isDark
      ? ['#1E293B', '#334155'] as const
      : ['#FFFFFF', '#F8F9FF'] as const,
  };

  return (
    <LinearGradient
      colors={gradients[variant]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});