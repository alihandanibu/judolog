import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function NewTrainingRoute() {
  const theme = useTheme();
  // A directly opened modal may have no previous screen to return to.
  const close = () => router.canGoBack() ? router.back() : router.replace('/');

  return (
    <>
      <Stack.Screen options={{
        headerLeft: () => (
          <Pressable accessibilityRole="button" onPress={close} hitSlop={8} style={styles.cancel}>
            <Text style={[styles.cancelText, { color: theme.primary }]}>Cancel</Text>
          </Pressable>
        ),
      }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.eyebrow, { color: theme.primary }]}>YOUR NEXT SESSION</Text>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
          Make time for the mat.
        </Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          Reflect on the techniques you practiced, what went well and what you want to improve.
          Return to your journal when you are ready.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={close}
          style={({ pressed }) => [styles.done, { backgroundColor: theme.primary, opacity: pressed ? 0.7 : 1 }]}
        >
          <Text style={[styles.doneText, { color: theme.onPrimary }]}>Done</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 20, width: '100%', maxWidth: 760, alignSelf: 'center' },
  eyebrow: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  title: { fontSize: 30, fontWeight: '800', lineHeight: 38 },
  body: { fontSize: 17, lineHeight: 27 },
  cancel: { minHeight: 44, justifyContent: 'center', paddingRight: 8 },
  cancelText: { fontSize: 16 },
  done: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  doneText: { fontSize: 16, fontWeight: '700' },
});
