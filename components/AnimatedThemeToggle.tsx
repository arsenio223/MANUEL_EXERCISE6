import React from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useThemeStore } from '../store/useThemeStore';

export default function AnimatedThemeToggle() {
  const { theme, currentTheme, setTheme } = useThemeStore();
  const isDark = currentTheme === 'dark';
  
  const animatedValue = React.useRef(new Animated.Value(isDark ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: isDark ? 1 : 0,
      useNativeDriver: false,
      tension: 300,
      friction: 20,
    }).start();
  }, [isDark]);

  const toggleTheme = async () => {
    // Cycle through themes: light -> dark -> custom -> light
    if (currentTheme === 'light') {
      await setTheme('dark');
    } else if (currentTheme === 'dark') {
      await setTheme('custom');
    } else {
      await setTheme('light');
    }
  };

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 28],
  });

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#6366F1', '#818CF8'],
  });

  const styles = StyleSheet.create({
    container: {
      width: 80,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      justifyContent: 'center',
      paddingHorizontal: 4,
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
    iconsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 8,
    },
    icon: {
      fontSize: 16,
      opacity: 0.5,
      zIndex: 0,
    },
    activeIcon: {
      opacity: 1,
    },
    toggleThumb: {
      position: 'absolute',
      width: 32,
      height: 32,
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
  });

  return (
    <TouchableOpacity onPress={toggleTheme} activeOpacity={0.8}>
      <View style={styles.container}>
        <View style={styles.iconsContainer}>
          <Text style={[styles.icon, !isDark && styles.activeIcon]}>☀️</Text>
          <Text style={[styles.icon, isDark && styles.activeIcon]}>🌙</Text>
        </View>
        <Animated.View
          style={[
            styles.toggleThumb,
            {
              transform: [{ translateX }],
              backgroundColor,
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
}