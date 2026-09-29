import * as Location from 'expo-location';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppHeader, InfoCard, Screen, SectionLabel } from '@/components/Ui';
import colors from '@/constants/colors';
import { actionFeedback } from '@/utils/feedback';

const c = colors.light;
type Forecast = {
  current: { temperature_2m: number; relative_humidity_2m: number; wind_speed_10m: number; precipitation: number };
  daily: { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] };
};

export default function WeatherScreen() {
  const router = useRouter();
  const [data, setData] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [locationLabel, setLocationLabel] = useState('Your farm location');

  const fetchWeather = async () => {
    actionFeedback();
    setLoading(true);
    setError('');
    try {
      let latitude = 17.385;
      let longitude = 78.487;
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.granted) {
        const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        latitude = location.coords.latitude;
        longitude = location.coords.longitude;
        const places = await Location.reverseGeocodeAsync({ latitude, longitude });
        const place = places[0];
        setLocationLabel([place?.district, place?.region].filter(Boolean).join(', ') || 'Your farm location');
      }
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`,
      );
      if (!response.ok) throw new Error('Weather unavailable');
      setData(await response.json() as Forecast);
    } catch {
      setError('We could not reach the forecast service. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <AppHeader title="Live weather" subtitle="Use the forecast to plan field work" onBack={() => router.back()} right={<Feather name="cloud-rain" size={19} color={c.leaf} />} />
      {!data ? (
        <View style={styles.empty}>
          <View style={styles.weatherIcon}><Feather name="cloud-rain" size={38} color={c.leaf} /></View>
          <Text style={styles.emptyTitle}>{error ? 'Weather is taking a moment' : 'Forecast for your farm'}</Text>
          <Text style={styles.emptyBody}>{error || 'Allow location access for a local forecast. If you skip it, we’ll show the Telangana region.'}</Text>
          <Pressable onPress={fetchWeather} disabled={loading} style={({ pressed }) => [styles.fetchButton, pressed && styles.pressed, loading && styles.disabled]}>
            {loading ? <ActivityIndicator color={c.primaryForeground} /> : <><Text style={styles.fetchText}>{error ? 'Try again' : 'Fetch live weather'}</Text><Feather name={error ? 'refresh-cw' : 'arrow-right'} size={18} color={c.primaryForeground} /></>}
          </Pressable>
        </View>
      ) : (
        <View style={styles.content}>
          <InfoCard accent={c.leaf} style={styles.current}>
            <View style={styles.location}><Feather name="map-pin" size={14} color={c.leaf} /><Text style={styles.locationText}>{locationLabel}</Text></View>
            <Text style={styles.temp}>{Math.round(data.current.temperature_2m)}°</Text>
            <Text style={styles.condition}>Current conditions</Text>
            <View style={styles.metrics}>
              <Metric icon="droplet" label="Humidity" value={`${data.current.relative_humidity_2m}%`} />
              <Metric icon="wind" label="Wind" value={`${Math.round(data.current.wind_speed_10m)} km/h`} />
              <Metric icon="cloud-rain" label="Rain now" value={`${data.current.precipitation} mm`} />
            </View>
          </InfoCard>
          <SectionLabel>7-DAY OUTLOOK</SectionLabel>
          <View style={styles.forecast}>
            {data.daily.time.map((day, index) => (
              <View key={day} style={styles.dayRow}>
                <Text style={styles.day}>{index === 0 ? 'Today' : new Date(day).toLocaleDateString('en-IN', { weekday: 'short' })}</Text>
                <View style={styles.rain}><Feather name="droplet" size={14} color={c.leaf} /><Text style={styles.rainText}>{data.daily.precipitation_probability_max[index]}%</Text></View>
                <Text style={styles.highLow}>{Math.round(data.daily.temperature_2m_max[index])}° / {Math.round(data.daily.temperature_2m_min[index])}°</Text>
              </View>
            ))}
          </View>
          <Pressable onPress={fetchWeather} disabled={loading} style={styles.refresh}>
            {loading ? <ActivityIndicator size="small" color={c.leaf} /> : <Feather name="refresh-cw" size={15} color={c.leaf} />}
            <Text style={styles.refreshText}>{loading ? 'Refreshing…' : 'Refresh forecast'}</Text>
          </Pressable>
        </View>
      )}
    </Screen>
  );
}

function Metric({ icon, label, value }: { icon: 'droplet' | 'wind' | 'cloud-rain'; label: string; value: string }) {
  return <View style={styles.metric}><Feather name={icon} size={16} color={c.leaf} /><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricLabel}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  empty: { alignItems: 'center', padding: 30, marginTop: 35 },
  weatherIcon: { width: 86, height: 86, borderRadius: 30, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  emptyTitle: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 20, textAlign: 'center' },
  emptyBody: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 8, maxWidth: 290 },
  fetchButton: { minHeight: 52, paddingHorizontal: 20, borderRadius: 16, backgroundColor: c.leaf, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, marginTop: 24 },
  fetchText: { fontFamily: 'Inter_700Bold', color: c.primaryForeground, fontSize: 14 },
  current: { backgroundColor: c.mint, borderColor: c.mint, padding: 20, marginBottom: 26 },
  location: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locationText: { color: c.secondaryForeground, fontFamily: 'Inter_500Medium', fontSize: 12 },
  temp: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 60, marginTop: 15 },
  condition: { fontFamily: 'Inter_400Regular', color: c.secondaryForeground, fontSize: 13, marginTop: -5 },
  metrics: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22, paddingTop: 16, borderTopWidth: 1, borderTopColor: c.border },
  metric: { alignItems: 'center', minWidth: 75 },
  metricValue: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 14, marginTop: 7 },
  metricLabel: { fontFamily: 'Inter_400Regular', color: c.secondaryForeground, fontSize: 10, marginTop: 3 },
  forecast: { borderWidth: 1, borderColor: c.border, borderRadius: 17, backgroundColor: c.card, paddingHorizontal: 15 },
  dayRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: c.border },
  day: { flex: 1, fontFamily: 'Inter_600SemiBold', color: c.foreground, fontSize: 13 },
  rain: { flexDirection: 'row', gap: 5, alignItems: 'center', width: 68 },
  rainText: { fontFamily: 'Inter_500Medium', color: c.leaf, fontSize: 12 },
  highLow: { width: 78, textAlign: 'right', fontFamily: 'Inter_600SemiBold', color: c.mutedForeground, fontSize: 12 },
  refresh: { alignSelf: 'center', flexDirection: 'row', gap: 7, alignItems: 'center', padding: 16 },
  refreshText: { fontFamily: 'Inter_600SemiBold', color: c.leaf, fontSize: 12 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.55 },
});