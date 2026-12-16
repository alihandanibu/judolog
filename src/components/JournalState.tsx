import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTrainings } from '@/hooks/use-trainings';
import { useTheme } from '@/hooks/use-theme';

export default function JournalState() {
  const { status, errorMessage, retry } = useTrainings();
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {(status === 'idle' || status === 'loading') ? (
        <>
          <ActivityIndicator color={theme.primary} size="large" accessibilityLabel="Loading trainings" />
          <Text style={{ color: theme.muted }}>Loading trainingsâ€¦</Text>
        </>
      ) : (
        <>
          <Text accessibilityRole="alert" style={{ color: theme.text }}>{errorMessage}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={retry}
            style={[styles.button, { backgroundColor: theme.primary }]}
          >
            <Text style={{ color: theme.onPrimary, fontWeight: '700' }}>Try again</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16, justifyContent: 'center', alignItems: 'center' },
  button: { padding: 16, borderRadius: 12 },
});
