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
        name="index"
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
      <Stack.Screen name="training/[id]" options={{ title: '' }} />
    </Stack>
  );
}
