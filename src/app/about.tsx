import { router, Stack } from 'expo-router';
import { useTheme, type Theme } from '@/hooks/use-theme';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { resetTrainings, useTrainingsStore, useHydrationIssue } from '@/store/trainings-store';

export default function AboutScreen() {
  const theme = useTheme();
  const styles = createStyles(theme);
  const hydrated = useTrainingsStore((s) => s.hydrated);
  const issue = useHydrationIssue((s) => s.message);
  async function performReset() {
    try { await resetTrainings(); } catch {
      if (Platform.OS === 'web') window.alert('Could not reset saved data');
      else Alert.alert('Reset failed', 'Could not reset saved data');
    }
  }
  function confirmReset() {
    const message = 'Replace your saved journal with the original sample sessions?';
    if (Platform.OS === 'web') {
      if (window.confirm(message)) void performReset();
    } else {
      Alert.alert('Reset journal?', message, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => { void performReset(); } },
      ]);
    }
  }
  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <>
      <Stack.Screen
        options={{

          headerLeft: () => (
            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel="Back to training list"
              hitSlop={8}
            >
              <Text style={styles.back}>←</Text>
            </Pressable>
          ),
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>Your judo journey</Text>

        <Text style={styles.description}>
          JudoLog is a training journal for judoka. It shows training sessions,
          practiced techniques and time spent on the mat.
        </Text>
        <Pressable accessibilityRole="button" disabled={!hydrated && !issue}
          onPress={confirmReset} style={{ padding: 12, opacity: hydrated || issue ? 1 : 0.5 }}>
          <Text style={{ color: theme.danger, fontWeight: '700' }}>Reset saved journal</Text>
        </Pressable>
      </View>
    </>
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: theme.text,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.muted,
  },
  back: {
    fontSize: 28,
    color: theme.text,
    paddingHorizontal: 8,
  },
});
