/*
 * Lab 8 navigator plan
 * Root Stack - src/app/_layout.tsx
 *   (tabs) NativeTabs
 *     (trainings) Stack
 *       index          /                  Training list
 *       training/[id]  /training/:id      Training details
 *     stats Stack
 *       index          /stats             Training statistics
 *   about              /about             Covers tabs
 *   new-training       /new-training      Modal over tabs
 *   +not-found                            Unknown addresses
 * Each tab has its own Stack and navigation history.
 * Parenthesized route groups do not add public URL segments.
 */
import { Stack } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';


export default function RootLayout() {
  const theme = useTheme();
  const options = {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
    headerTransparent: false,
    contentStyle: { backgroundColor: theme.background },
  };
  return (
    <>
      <Stack screenOptions={options}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About JudoLog' }} />


      </Stack>
    </>
  );
}
