import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />

      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>
          Page not found
        </Text>

        <Text style={[styles.message, { color: theme.muted }]}>
          There is no JudoLog screen at this address.
        </Text>

        <Link href="/" replace style={[styles.link, { color: theme.primary }]}>
          Back to the list
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
  },
  link: {
    fontSize: 16,
    padding: 12,
    fontWeight: '700',
  },
});
