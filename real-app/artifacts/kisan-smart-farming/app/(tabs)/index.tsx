import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppHeader, InfoCard, Screen, SectionLabel, ToolTile } from '@/components/Ui';
import colors from '@/constants/colors';
import { useFarm } from '@/context/FarmContext';

const c = colors.light;
const tools = [
  { icon: 'book-open' as const, label: 'Crop guide', detail: 'Season-wise crop planning', route: '/crop-info' as const, accent: c.mint },
  { icon: 'cloud-rain' as const, label: 'Weather', detail: 'Live farm forecast', route: '/weather' as const, accent: c.sky },
  { icon: 'activity' as const, label: 'Fertilizer', detail: 'Plan nutrients by acre', route: '/fertilizer' as const, accent: c.field },
  { icon: 'search' as const, label: 'Pest control', detail: 'Identify common issues', route: '/pest-control' as const, accent: c.dangerSoft },
  { icon: 'trending-up' as const, label: 'Cash crops', detail: 'Compare crop potential', route: '/cash-crops' as const, accent: c.field },
  { icon: 'file-text' as const, label: 'Govt schemes', detail: 'Benefits and official links', route: '/government-schemes' as const, accent: c.sky },
];

export default function HomeScreen() {
  const router = useRouter();
  const { profile } = useFarm();
  const firstName = profile?.name?.split(' ')[0] || 'Farmer';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
  return (
    <Screen>
      <AppHeader title="KISAN" subtitle={profile?.district ? `${profile.district}, ${profile.state}` : 'Smart farming companion'} right={<Pressable onPress={() => router.push('/farming-tips')} style={styles.headerAction}><Feather name="sun" size={18} color={c.fieldStrong} /></Pressable>} />
      <View style={styles.greeting}>
        <View style={styles.greetingCopy}><Text style={styles.eyebrow}>{greeting}</Text><Text style={styles.title}>Hello, {firstName}.</Text><Text style={styles.subtitle}>Make today count in the field.</Text></View>
        <View style={styles.sunBadge}><Feather name="sunrise" size={28} color={c.fieldStrong} /></View>
      </View>
      <InfoCard accent={c.fieldStrong} style={styles.farmCard}>
        <View style={styles.cardTop}><View><Text style={styles.cardEyebrow}>YOUR FARM</Text><Text style={styles.farmValue}>{profile?.landSize || '—'} acres</Text></View><View style={styles.farmIcon}><Feather name="map-pin" size={18} color={c.leaf} /></View></View>
        <View style={styles.farmStats}><View><Text style={styles.statLabel}>SOIL</Text><Text style={styles.statValue}>{profile?.soilType || 'Add profile'}</Text></View><View><Text style={styles.statLabel}>STATE</Text><Text style={styles.statValue}>{profile?.state || 'Telangana'}</Text></View><View><Text style={styles.statLabel}>SEASON</Text><Text style={styles.statValue}>Kharif</Text></View></View>
      </InfoCard>
      <View style={styles.sectionHeading}><SectionLabel>TOOLS FOR YOUR FARM</SectionLabel><Text style={styles.toolCount}>6 tools</Text></View>
      <View style={styles.toolGrid}>{tools.map((tool) => <ToolTile key={tool.label} {...tool} />)}</View>
      <Pressable onPress={() => router.push('/farming-tips')} style={({ pressed }) => [styles.tipBanner, pressed && styles.pressed]}>
        <View style={styles.tipIcon}><Feather name="sun" size={20} color={c.accentForeground} /></View><View style={styles.tipCopy}><Text style={styles.tipTitle}>One useful tip for today</Text><Text style={styles.tipText}>Check soil moisture before your first irrigation.</Text></View><Feather name="chevron-right" size={19} color={c.accentForeground} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerAction: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  greeting: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 18, flexDirection: 'row', alignItems: 'center' },
  greetingCopy: { flex: 1 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.1, color: c.leaf, marginBottom: 7 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 28, color: c.foreground, letterSpacing: -0.5 },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, color: c.mutedForeground, marginTop: 5 },
  sunBadge: { width: 58, height: 58, borderRadius: 20, backgroundColor: c.field, alignItems: 'center', justifyContent: 'center' },
  farmCard: { marginHorizontal: 20, paddingLeft: 20 },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardEyebrow: { color: c.mutedForeground, fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1 },
  farmValue: { color: c.foreground, fontFamily: 'Inter_700Bold', fontSize: 24, marginTop: 5 },
  farmIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center' },
  farmStats: { flexDirection: 'row', gap: 28, borderTopWidth: 1, borderTopColor: c.border, marginTop: 16, paddingTop: 14 },
  statLabel: { fontFamily: 'Inter_700Bold', fontSize: 9, letterSpacing: 0.8, color: c.mutedForeground },
  statValue: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: c.secondaryForeground, marginTop: 4 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 26 },
  toolCount: { fontFamily: 'Inter_500Medium', color: c.mutedForeground, fontSize: 11, marginBottom: 12 },
  toolGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20 },
  tipBanner: { marginHorizontal: 20, marginTop: 8, padding: 15, backgroundColor: c.field, borderRadius: 18, flexDirection: 'row', alignItems: 'center' },
  tipIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: '#FFF4D5', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  tipCopy: { flex: 1 },
  tipTitle: { fontFamily: 'Inter_700Bold', color: c.accentForeground, fontSize: 13 },
  tipText: { fontFamily: 'Inter_400Regular', color: c.accentForeground, opacity: 0.8, fontSize: 11, lineHeight: 16, marginTop: 4 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
});