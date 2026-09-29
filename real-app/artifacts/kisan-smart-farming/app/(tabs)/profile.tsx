import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppHeader, InfoCard, Screen, SectionLabel } from '@/components/Ui';
import colors from '@/constants/colors';
import { useFarm } from '@/context/FarmContext';

const c = colors.light;
export default function ProfileTab() {
  const router = useRouter();
  const { profile, clearProfile } = useFarm();
  const reset = () => Alert.alert('Start over?', 'This clears your saved farm profile from this device.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Clear profile', style: 'destructive', onPress: async () => { await clearProfile(); router.replace('/'); } }]);
  return (
    <Screen>
      <AppHeader title="Farm profile" subtitle="Your saved farm details" />
      <View style={styles.hero}><View style={styles.avatar}><Text style={styles.avatarText}>{profile?.name?.slice(0, 1).toUpperCase() || 'F'}</Text></View><Text style={styles.name}>{profile?.name || 'Your profile'}</Text><Text style={styles.place}>{profile?.village || profile?.district || 'Add your farm details'}</Text></View>
      <InfoCard style={styles.card}><SectionLabel>FARM DETAILS</SectionLabel><Row label="Land size" value={profile?.landSize ? `${profile.landSize} acres` : 'Not added'} /><Row label="Soil type" value={profile?.soilType || 'Not added'} /><Row label="State" value={profile?.state || 'Not added'} /><Row label="Language" value={profile?.language || 'English'} /></InfoCard>
      <Pressable onPress={() => router.push('/farmer-profile')} style={styles.action}><Feather name="edit-3" size={18} color={c.leaf} /><Text style={styles.actionText}>Edit farm profile</Text><Feather name="chevron-right" size={18} color={c.mutedForeground} /></Pressable>
      <Pressable onPress={reset} style={[styles.action, styles.dangerAction]}><Feather name="refresh-cw" size={18} color={c.destructive} /><Text style={[styles.actionText, { color: c.destructive }]}>Clear profile and start over</Text></Pressable>
    </Screen>
  );
}
function Row({ label, value }: { label: string; value: string }) { return <View style={styles.row}><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowValue}>{value}</Text></View>; }
const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 26 }, avatar: { width: 78, height: 78, borderRadius: 28, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center', marginBottom: 13 }, avatarText: { fontFamily: 'Inter_700Bold', fontSize: 30, color: c.leaf }, name: { fontFamily: 'Inter_700Bold', fontSize: 22, color: c.foreground }, place: { fontFamily: 'Inter_400Regular', fontSize: 13, color: c.mutedForeground, marginTop: 5 }, card: { marginHorizontal: 20 }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: c.border, paddingVertical: 13 }, rowLabel: { fontFamily: 'Inter_500Medium', fontSize: 13, color: c.mutedForeground }, rowValue: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: c.foreground, maxWidth: '56%', textAlign: 'right' }, action: { marginHorizontal: 20, marginTop: 12, padding: 17, borderRadius: 16, backgroundColor: c.card, borderWidth: 1, borderColor: c.border, flexDirection: 'row', alignItems: 'center', gap: 11 }, actionText: { flex: 1, fontFamily: 'Inter_600SemiBold', color: c.foreground, fontSize: 14 }, dangerAction: { backgroundColor: c.dangerSoft, borderColor: c.dangerSoft } });