import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';


export default function JournalState() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <ActivityIndicator color={theme.primary} size="large" accessibilityLabel="Loading saved trainings" />
      <Text style={{ color: theme.muted }}>Loading saved trainings...</Text>

    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16, justifyContent: 'center', alignItems: 'center' },
});
