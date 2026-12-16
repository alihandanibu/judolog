import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import TrainingForm from '@/components/TrainingForm';
import { getTraining, updateTraining } from '@/data/api';
import { useTrainingsStore } from '@/store/trainings-store';
import { useTheme } from '@/hooks/use-theme';
import { toFormValues } from '@/utils/to-form-values';

export default function EditTrainingRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const training = getTraining(id);
  if (!training) return (
    <View style={{ padding: 24, backgroundColor: theme.background, flex: 1 }}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={{ color: theme.text }}>Training not found.</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: 'Edit training' }} />
      <TrainingForm
        initialValues={toFormValues(training)}
        submitLabel="Save changes"
        onCancel={() => {
          if (router.canGoBack()) router.back();
          else router.replace({ pathname: '/training/[id]', params: { id } });
        }}
        onSubmit={async (session) => {
          await updateTraining(id, session);
          await useTrainingsStore.getState().refresh();
          if (router.canGoBack()) router.back();
          else router.replace({ pathname: '/training/[id]', params: { id } });
        }}
      />
    </>
  );
}
