import { router, Stack } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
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
          title: 'About JudoLog',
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#14213D',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
  },
  back: {
    fontSize: 28,
    color: '#14213D',
    paddingHorizontal: 8,
  },
});
