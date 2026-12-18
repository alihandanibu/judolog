// Fixed public city coordinates; no device location or API key.
export async function fetchConditioningWeather(signal?: AbortSignal) {
  const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=43.8563&longitude=18.4131&current=temperature_2m,wind_speed_10m&timezone=Europe%2FSarajevo', { signal });
  if (!response.ok) throw new Error('Weather request failed: ' + response.status);
  const data = await response.json();
  const current = data?.current;
  if (!current || typeof current.temperature_2m !== 'number' || typeof current.wind_speed_10m !== 'number') throw new Error('Unexpected weather data');
  return { temperature: current.temperature_2m as number, wind: current.wind_speed_10m as number };
}
