import { useColorScheme } from 'react-native';

const palettes = {
  light: {
    background: '#F8FAFC',
    text: '#14213D',
    muted: '#475569',
    primary: '#1D4ED8',
  },
  dark: {
    background: '#0B1220',
    text: '#F1F5F9',
    muted: '#A9B9CE',
    primary: '#93C5FD',
  },
};

export type Theme = typeof palettes.light;

export function useTheme() {
  const colorScheme = useColorScheme();

  return colorScheme === 'dark' ? palettes.dark : palettes.light;
}
