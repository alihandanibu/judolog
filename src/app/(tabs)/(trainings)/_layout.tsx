import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function TrainingsLayout() {
  const theme = useTheme();
  const options = {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
    headerTransparent: false,
    contentStyle: { backgroundColor: theme.background },
  };
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{
        title: 'JudoLog',
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 4 }}>
            <Link href="/about" style={{ color: theme.primary, fontSize: 16, padding: 12 }}>About</Link>
          </View>
        ),
      }} />
      <Stack.Screen name="training/[id]" options={{ title: 'Training details' }} />
    </Stack>
  );
}
