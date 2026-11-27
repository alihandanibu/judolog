import { Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import TrainingDetails from '@/components/TrainingDetails';
import { getTraining } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

export default function TrainingDetailsScreen() {
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const theme = useTheme();
  const training = getTraining(id);

  if (!training) {
    return (
      <>
        <Stack.Screen options={{ title: 'Training not found' }} />
        <View style={{ flex: 1, backgroundColor: theme.background }}>
          <EmptyState
            title="Training not found"
            message="There is no training with this ID."
          />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: training.title }} />
      <TrainingDetails training={training} from={from} />
    </>
  );
}
