import { Link } from 'expo-router';
import ConditioningWeather from '@/components/ConditioningWeather';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import JournalState from '@/components/JournalState';
import { useTrainingsStore } from '@/store/trainings-store';
import { useShallow } from 'zustand/react/shallow';
import { useTheme } from '@/hooks/use-theme';
import { useSettings, useDurationFormat } from '@/context/settings-context';

export default function StatsRoute() {
  const theme = useTheme();
  const { durationUnit, setDurationUnit, settingsHydrated } = useSettings();
  const formatDuration = useDurationFormat();
  const { trainings, hydrated } = useTrainingsStore(
    useShallow((s) => ({ trainings: s.trainings, hydrated: s.hydrated })),
  );

  if (!hydrated) return <JournalState />;

  const totalMinutes = trainings.reduce((total, training) => total + training.durationMinutes, 0);
  const longest = trainings.reduce<(typeof trainings)[number] | undefined>(
    (best, training) => !best || training.durationMinutes > best.durationMinutes ? training : best,
    undefined,
  );
  const techniqueCount = new Set(trainings.flatMap((training) => training.techniques)).size;
  const average = trainings.length ? Math.round(totalMinutes / trainings.length) : 0;
  const metrics = [
    { label: 'Sessions', value: String(trainings.length) },
    { label: 'Total duration', value: formatDuration(totalMinutes) },
    { label: 'Average duration', value: formatDuration(average) },
    { label: 'Techniques practiced', value: String(techniqueCount) },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.eyebrow, { color: theme.primary }]}>TIME ON THE MAT</Text>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
        Every session adds up.
      </Text>
      <Text style={[styles.body, { color: theme.muted }]}>
        Your journal, in numbers. Keep showing up and building your judo.
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: theme.text }}>Display duration in hours</Text>
        <Switch accessibilityLabel="Display duration in hours" disabled={!settingsHydrated} value={durationUnit === 'hours'}
          onValueChange={(enabled) => setDurationUnit(enabled ? 'hours' : 'minutes')} />
      </View>
      <ConditioningWeather />
      <View style={styles.metrics}>
        {metrics.map(({ label, value }) => (
          <View key={label} style={[styles.metric, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
            <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
          </View>
        ))}
      </View>
      {longest ? (
        <View style={[styles.highlight, { backgroundColor: theme.surface }]}>
          <Text style={[styles.eyebrow, { color: theme.primary }]}>LONGEST SESSION</Text>
          <Text style={[styles.sessionTitle, { color: theme.text }]}>{longest.title}</Text>
          <Text style={[styles.body, { color: theme.muted }]}>
            {formatDuration(longest.durationMinutes)} · {longest.date}
          </Text>
          <Link
            href={{ pathname: '/training/[id]', params: { id: longest.id } }}
            withAnchor
            style={[styles.link, { color: theme.primary }]}
          >
            Open training
          </Link>
        </View>
      ) : (
        <EmptyState title="Your progress starts here" message="Your training statistics will appear after your first session." />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 16, width: '100%', maxWidth: 900, alignSelf: 'center', paddingBottom: 40 },
  eyebrow: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  title: { fontSize: 30, lineHeight: 38, fontWeight: '800' },
  body: { fontSize: 16, lineHeight: 24 },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginVertical: 8 },
  metric: { flexGrow: 1, flexBasis: '44%', padding: 20, borderWidth: 1, borderRadius: 16, gap: 8 },
  value: { fontSize: 36, fontWeight: '800' },
  label: { fontSize: 14 },
  highlight: { padding: 20, borderRadius: 16, gap: 12 },
  sessionTitle: { fontSize: 22, fontWeight: '700' },
  link: { paddingVertical: 8, fontSize: 16, fontWeight: '700', alignSelf: 'flex-start' },
});
