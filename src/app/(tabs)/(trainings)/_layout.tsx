import { Stack } from 'expo-router';
import { View } from 'react-native';
import HeaderLink from '@/components/HeaderLink';
import { useHeaderOptions } from '@/hooks/use-header-options';

export const unstable_settings = { initialRouteName: 'index' };

export default function TrainingsLayout() {
  const options = useHeaderOptions();
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{
        title: 'JudoLog',
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 4 }}>
            <HeaderLink label="About" href="/about" />
            <HeaderLink label="Guide" href="/training-guide" />
            <HeaderLink label="Add" href="/new-training" />
          </View>
        ),
      }} />
      <Stack.Screen name="training/[id]" options={{ title: 'Training details' }} />
    </Stack>
  );
}
