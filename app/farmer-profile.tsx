import { Feather } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { AppHeader, PrimaryButton, SectionLabel } from '@/components/Ui';
import colors from '@/constants/colors';
import { FarmerProfile, Gender, SoilType, useFarm } from '@/context/FarmContext';

const c = colors.light;
const soilOptions: { name: SoilType; color: string; detail: string }[] = [
  { name: 'Black soil', color: '#3D443D', detail: 'Holds moisture well' },
  { name: 'Red soil', color: '#B75E4A', detail: 'Warm and well-drained' },
  { name: 'Alluvial soil', color: '#C8A657', detail: 'Fertile river soil' },
  { name: 'Laterite soil', color: '#A8643C', detail: 'Needs added nutrition' },
];

export default function FarmerProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ language?: string }>();
  const { profile, saveProfile } = useFarm();
  const [name, setName] = useState(profile?.name ?? '');
  const [age, setAge] = useState(profile?.age ?? '');
  const [gender, setGender] = useState<Gender>(profile?.gender ?? 'Male');
  const [state, setState] = useState(profile?.state ?? 'Telangana');
  const [district, setDistrict] = useState(profile?.district ?? '');
  const [village, setVillage] = useState(profile?.village ?? '');
  const [landSize, setLandSize] = useState(profile?.landSize ?? '');
  const [soilType, setSoilType] = useState<SoilType | ''>(profile?.soilType ?? '');

  const save = async () => {
    if (!name.trim() || !landSize.trim() || !soilType) {
      Alert.alert('A few details are missing', 'Add your name, land size, and soil type to continue.');
      return;
    }
    const next: FarmerProfile = {
      name: name.trim(), age, gender, language: params.language ?? profile?.language ?? 'English',
      state: state.trim() || 'Telangana', district: district.trim(), mandal: '', village: village.trim(), landSize: landSize.trim(), soilType,
    };
    await saveProfile(next);
    router.replace('/(tabs)' as Href);
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Your farm profile" subtitle="A little context helps us tailor advice" onBack={profile ? () => router.back() : undefined} />
      <KeyboardAwareScrollViewCompat contentContainerStyle={styles.content}>
        <View style={styles.intro}><View style={styles.introIcon}><Feather name="map" size={22} color={c.leaf} /></View><Text style={styles.introText}>This stays on your phone and helps calculate farm-specific recommendations.</Text></View>
        <SectionLabel>ABOUT YOU</SectionLabel>
        <TextInput style={styles.input} placeholder="Full name *" placeholderTextColor={c.mutedForeground} value={name} onChangeText={setName} />
        <View style={styles.row}>
          <TextInput style={[styles.input, styles.flex]} placeholder="Age" placeholderTextColor={c.mutedForeground} keyboardType="number-pad" value={age} onChangeText={setAge} />
          <View style={styles.flex}><Text style={styles.fieldLabel}>GENDER</Text><View style={styles.segmented}>{(['Male', 'Female', 'Other'] as Gender[]).map((item) => <Pressable key={item} onPress={() => setGender(item)} style={[styles.segment, gender === item && styles.segmentActive]}><Text style={[styles.segmentText, gender === item && styles.segmentTextActive]}>{item}</Text></Pressable>)}</View></View>
        </View>
        <SectionLabel>WHERE YOU FARM</SectionLabel>
        <TextInput style={styles.input} placeholder="State" placeholderTextColor={c.mutedForeground} value={state} onChangeText={setState} />
        <View style={styles.row}><TextInput style={[styles.input, styles.flex]} placeholder="District" placeholderTextColor={c.mutedForeground} value={district} onChangeText={setDistrict} /><TextInput style={[styles.input, styles.flex]} placeholder="Village" placeholderTextColor={c.mutedForeground} value={village} onChangeText={setVillage} /></View>
        <SectionLabel>YOUR LAND</SectionLabel>
        <TextInput style={styles.input} placeholder="Land size in acres *" placeholderTextColor={c.mutedForeground} keyboardType="decimal-pad" value={landSize} onChangeText={setLandSize} />
        <Text style={styles.helper}>Use decimals for part-acre plots, for example 2.5 acres.</Text>
        <Text style={[styles.fieldLabel, styles.soilLabel]}>SOIL TYPE *</Text>
        <View style={styles.soilGrid}>{soilOptions.map((soil) => { const active = soilType === soil.name; return <Pressable key={soil.name} onPress={() => setSoilType(soil.name)} style={[styles.soilCard, active && styles.soilCardActive]}><View style={[styles.soilDot, { backgroundColor: soil.color }]} /><View style={styles.soilCopy}><Text style={styles.soilName}>{soil.name}</Text><Text style={styles.soilDetail}>{soil.detail}</Text></View>{active ? <Feather name="check-circle" size={19} color={c.leaf} /> : null}</Pressable>; })}</View>
        <PrimaryButton label={profile ? 'Save changes' : 'Start farming'} onPress={save} icon="arrow-right" />
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: c.background },
  content: { padding: 20, gap: 12, paddingBottom: 40 },
  intro: { padding: 15, borderRadius: 16, backgroundColor: c.mint, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  introIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  introText: { flex: 1, color: c.secondaryForeground, fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 18 },
  input: { minHeight: 52, borderWidth: 1, borderColor: c.input, borderRadius: 14, backgroundColor: c.card, paddingHorizontal: 15, fontFamily: 'Inter_500Medium', color: c.foreground, fontSize: 14 },
  row: { flexDirection: 'row', gap: 10, alignItems: 'flex-end' },
  flex: { flex: 1 },
  fieldLabel: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.8, color: c.mutedForeground, marginBottom: 7 },
  segmented: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, borderColor: c.input, backgroundColor: c.card, padding: 3, minHeight: 52 },
  segment: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  segmentActive: { backgroundColor: c.leaf },
  segmentText: { color: c.mutedForeground, fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  segmentTextActive: { color: c.primaryForeground },
  helper: { color: c.mutedForeground, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: -4 },
  soilLabel: { marginTop: 8 },
  soilGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  soilCard: { width: '48%', minHeight: 76, borderWidth: 1, borderColor: c.border, borderRadius: 15, backgroundColor: c.card, padding: 12, flexDirection: 'row', alignItems: 'center' },
  soilCardActive: { borderColor: c.leaf, backgroundColor: c.mint },
  soilDot: { width: 20, height: 20, borderRadius: 10, marginRight: 8 },
  soilCopy: { flex: 1 },
  soilName: { color: c.foreground, fontFamily: 'Inter_700Bold', fontSize: 11 },
  soilDetail: { color: c.mutedForeground, fontFamily: 'Inter_400Regular', fontSize: 9, lineHeight: 13, marginTop: 3 },
});