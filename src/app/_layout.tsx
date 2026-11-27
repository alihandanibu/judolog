/*
 * Lab 8 navigator plan
 *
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
 *
 * Each tab has its own Stack and navigation history.
 * Parenthesized route groups do not add public URL segments.
 */

import { Link, Stack } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        headerTransparent: false,
        contentStyle: {
          backgroundColor: theme.background,
        },
      }}
    >
      <Stack.Screen
        name="(tabs)/(trainings)/index"
        options={{
          title: 'JudoLog',
          headerRight: () => (
            <Link
              href="/about"
              style={{
                color: theme.primary,
                fontSize: 16,
                padding: 8,
              }}
            >
              About
            </Link>
          ),
        }}
      />

      <Stack.Screen
        name="about"
        options={{
          title: 'About JudoLog',
        }}
      />
      <Stack.Screen name="(tabs)/(trainings)/training/[id]" options={{ title: '' }} />
    </Stack>
  );
}
