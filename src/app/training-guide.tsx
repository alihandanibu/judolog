import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

const sections = [
  { title: 'Technique practice', description: 'Repeat entries, movement and throws with control. Focus on balance, timing and safe execution.' },
  { title: 'Groundwork', description: 'Practice holds, escapes and transitions on the mat. Record the techniques you want to revisit.' },
  { title: 'Randori', description: 'Apply your techniques with a partner in free practice. Note what worked and what to improve next time.' },
];

export default function TrainingGuideRoute() {
  const theme = useTheme();
  const close = () => router.canGoBack() ? router.back() : router.replace('/');

  return (
    <>
      <Stack.Screen options={{
        headerLeft: () => (
          <Pressable accessibilityRole="button" onPress={close} hitSlop={8} style={styles.close}>
            <Text style={{ color: theme.primary, fontSize: 16 }}>Close</Text>
          </Pressable>
        ),
      }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
          Know your practice.
        </Text>
        {sections.map(({ title, description }) => (
          <View key={title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
            <Text style={[styles.body, { color: theme.muted }]}>{description}</Text>
          </View>
        ))}
        <Pressable accessibilityRole="button" onPress={close} style={[styles.done, { backgroundColor: theme.primary }]}>
          <Text style={{ color: theme.onPrimary, fontSize: 16, fontWeight: '700' }}>Got it</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 24, width: '100%', maxWidth: 760, alignSelf: 'center' },
  title: { fontSize: 28, fontWeight: '800' },
  section: { gap: 8 },
  sectionTitle: { fontSize: 19, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24 },
  close: { minHeight: 44, justifyContent: 'center', paddingRight: 8 },
  done: { padding: 16, borderRadius: 12, alignItems: 'center' },
});
