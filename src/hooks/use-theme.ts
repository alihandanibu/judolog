import { useColorScheme } from 'react-native';

const light = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  surface: '#E6EEF7',
  text: '#14213D',
  muted: '#475569',
  primary: '#1D4ED8',
  onPrimary: '#FFFFFF',
  border: '#CBD5E1',
  danger: '#9F1239',
};

const dark: typeof light = {
  background: '#0B1220',
  card: '#142033',
  surface: '#1E3048',
  text: '#F1F5F9',
  muted: '#A9B9CE',
  primary: '#93C5FD',
  onPrimary: '#0B1220',
  border: '#34465F',
  danger: '#FDA4AF',
};

export type Theme = typeof light;

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}
