import { useQuery } from '@tanstack/react-query';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { fetchConditioningWeather } from '@/data/conditioning-weather';
import { useTheme } from '@/hooks/use-theme';

export default function ConditioningWeather() {
  const theme = useTheme();
  const query = useQuery({
    queryKey: ['conditioning-weather', 'sarajevo'],
    queryFn: ({ signal }) => fetchConditioningWeather(signal),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  return (
    <View style={{ gap: 8, padding: 16, borderRadius: 12, backgroundColor: theme.surface }}>
      <Text style={{ color: theme.text, fontWeight: '700' }}>Outdoor conditioning — Sarajevo</Text>
      {query.isPending ? <ActivityIndicator color={theme.primary} accessibilityLabel="Loading weather" /> : query.isError ? (
        <>
          <Text accessibilityRole="alert" style={{ color: theme.danger }}>Could not load weather.</Text>
          <Pressable accessibilityRole="button" onPress={() => { void query.refetch(); }}>
            <Text style={{ color: theme.primary }}>Try again</Text>
          </Pressable>
        </>
      ) : <Text style={{ color: theme.text }}>{query.data.temperature} °C · Wind {query.data.wind} km/h</Text>}
      <Text style={{ color: theme.muted }}>Source: Open-Meteo. Independent of your local training journal.</Text>
    </View>
  );
}
