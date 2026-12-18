import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import JournalState from '@/components/JournalState';
import TrainingDetails from '@/components/TrainingDetails';
import { useTraining, useTrainingsStore } from '@/store/trainings-store';
import { useTheme } from '@/hooks/use-theme';

export default function TrainingDetailsScreen() {
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const theme = useTheme();
  const hydrated = useTrainingsStore((s) => s.hydrated);
  const training = useTraining(id);

  if (!hydrated) return <JournalState />;

  if (!training) return (
    <>
      <Stack.Screen options={{ title: 'Training not found' }} />
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <EmptyState title="Training not found" message="There is no training with this ID." />
      </View>
    </>
  );

  return (
    <>
      <Stack.Screen options={{
        title: training.title,
        headerRight: () => (
          <Pressable onPress={() => router.push({ pathname: '/edit-training/[id]', params: { id: training.id } })}>
            <Text style={{ color: theme.primary, fontSize: 16 }}>Edit</Text>
          </Pressable>
        ),
      }} />
      <TrainingDetails training={training} from={from} />
    </>
  );
}
