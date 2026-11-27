import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from '@/hooks/use-theme';

export default function TabsLayout() {
  const theme = useTheme();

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

      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
