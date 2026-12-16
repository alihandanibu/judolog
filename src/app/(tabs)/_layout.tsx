import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from '@/hooks/use-theme';
import { useTrainingsStore } from '@/store/trainings-store';

export default function TabsLayout() {
  const theme = useTheme();
  const trainings = useTrainingsStore((s) => s.trainings);
  const status = useTrainingsStore((s) => s.status);
  return (
    <NativeTabs
      backgroundColor={theme.card}
      tintColor={theme.primary}
      indicatorColor={theme.surface}
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{ default: { color: theme.muted }, selected: { color: theme.primary } }}
    >
      <NativeTabs.Trigger name="(trainings)">
        <NativeTabs.Trigger.Label>Trainings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="list.bullet" md="list" />
        {status === 'ready' && trainings.length > 0 ? (
          <NativeTabs.Trigger.Badge>{String(trainings.length)}</NativeTabs.Trigger.Badge>
        ) : null}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
