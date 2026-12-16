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
 *   training-guide     /training-guide    Form sheet over tabs
 *   +not-found                            Unknown addresses
 * Each tab has its own Stack and navigation history.
 * Parenthesized route groups do not add public URL segments.
 */
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useTrainingsStore } from '@/store/trainings-store';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { TrainingsProvider } from '@/hooks/use-trainings';

export const unstable_settings = { initialRouteName: '(tabs)' };

export default function RootLayout() {
  const options = useHeaderOptions();
  const load = useTrainingsStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);
  return (
    <TrainingsProvider>
      <Stack screenOptions={options}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About JudoLog' }} />
        <Stack.Screen name="new-training" options={{ title: 'New training', presentation: 'modal' }} />
        <Stack.Screen name="edit-training/[id]" options={{ title: 'Edit training', presentation: 'modal' }} />
        <Stack.Screen name="training-guide" options={{
          title: 'Training guide', presentation: 'formSheet',
          sheetAllowedDetents: [0.5, 1], sheetGrabberVisible: true,
        }} />
      </Stack>
    </TrainingsProvider>
  );
}

