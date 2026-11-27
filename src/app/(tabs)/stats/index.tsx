import { ScrollView, Text } from 'react-native';
import { trainings } from '@/data/trainings';
import { useTheme } from '@/hooks/use-theme';

export default function StatsScreen() {
  const theme = useTheme();
  const minutes = trainings.reduce((total, session) => total + session.durationMinutes, 0);
  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text style={{ color: theme.text, fontSize: 28, fontWeight: '700' }}>Training statistics</Text>
      <Text style={{ color: theme.muted }}>{trainings.length} sessions</Text>
      <Text style={{ color: theme.muted }}>{minutes} minutes on the mat</Text>
    </ScrollView>
  );
}
