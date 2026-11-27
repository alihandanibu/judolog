import { Stack } from 'expo-router';
import { useHeaderOptions } from '@/hooks/use-header-options';

export default function StatsLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: 'Training stats' }} />
    </Stack>
  );
}
