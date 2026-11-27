import { router, Stack } from 'expo-router';
import { useTheme, type Theme } from '@/hooks/use-theme';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  const theme = useTheme();
  const styles = createStyles(theme);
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

