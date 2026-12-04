import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from '@/constants/theme';
export type { Theme } from '@/constants/theme';

export function useTheme() {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}
