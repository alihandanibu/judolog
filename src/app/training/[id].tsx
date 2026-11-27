import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import { getTraining } from '@/data/api';
import { useTheme, type Theme } from '@/hooks/use-theme';

export default function TrainingDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const styles = createStyles(theme);

  const training = getTraining(id);

  if (!training) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Training not found"
          message="There is no training with this ID."
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{training.title}</Text>
      <Text style={styles.description}>Session ID: {training.id}</Text>
    </View>
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.text,
  },
  description: {
    fontSize: 16,
    color: theme.muted,
  },
});
