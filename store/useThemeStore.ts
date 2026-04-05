import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  primary: string;
  primaryGradient: string[];
  secondary: string;
  accent: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  card: string;
  shadow: string;
}

export interface Theme {
  name: string;
  colors: ThemeColors;
  statusBar: 'dark-content' | 'light-content';
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  typography: {
    h1: object;
    h2: object;
    body: object;
    caption: object;
  };
}

// Light Mode Theme
const lightTheme: Theme = {
  name: 'Light Mode',
  colors: {
    background: '#FFFFFF',
    backgroundSecondary: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceElevated: '#FAFAFA',
    primary: '#6200EE',
    primaryGradient: ['#6200EE', '#9D4EDD'],
    secondary: '#03DAC6',
    accent: '#FF0266',
    text: '#000000',
    textSecondary: '#666666',
    textMuted: '#999999',
    border: '#E0E0E0',
    error: '#B00020',
    success: '#4CAF50',
    warning: '#FFC107',
    card: '#FFFFFF',
    shadow: '#000000',
  },
  statusBar: 'dark-content',
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: 'bold' },
    h2: { fontSize: 24, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: 'normal' },
    caption: { fontSize: 12, fontWeight: 'normal' },
  },
};

// Dark Mode Theme
const darkTheme: Theme = {
  name: 'Dark Mode',
  colors: {
    background: '#121212',
    backgroundSecondary: '#1E1E1E',
    surface: '#1E1E1E',
    surfaceElevated: '#2D2D2D',
    primary: '#BB86FC',
    primaryGradient: ['#BB86FC', '#6200EE'],
    secondary: '#03DAC6',
    accent: '#CF6679',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textMuted: '#808080',
    border: '#333333',
    error: '#CF6679',
    success: '#4CAF50',
    warning: '#FFC107',
    card: '#1E1E1E',
    shadow: '#000000',
  },
  statusBar: 'light-content',
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: 'bold' },
    h2: { fontSize: 24, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: 'normal' },
    caption: { fontSize: 12, fontWeight: 'normal' },
  },
};

interface ThemeState {
  currentTheme: string;
  theme: Theme;
  setTheme: (themeName: string) => Promise<void>;
  initializeTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  currentTheme: 'light',
  theme: lightTheme,
  
  setTheme: async (themeName: string) => {
    const newTheme = themeName === 'light' ? lightTheme : darkTheme;
    await AsyncStorage.setItem('app-theme', themeName);
    set({ 
      currentTheme: themeName, 
      theme: newTheme 
    });
  },
  
  initializeTheme: async () => {
    const savedTheme = await AsyncStorage.getItem('app-theme');
    const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
    const themeData = initialTheme === 'light' ? lightTheme : darkTheme;
    set({ 
      currentTheme: initialTheme, 
      theme: themeData 
    });
  },
}));