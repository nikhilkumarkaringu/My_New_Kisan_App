import { Feather } from '@expo/vector-icons';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '@/constants/colors';
import { useFarm } from '@/context/FarmContext';

const c = colors.light;
const languages = [
  { value: 'English', native: 'English', note: 'Clear and simple' },
  { value: 'Telugu', native: 'తెలుగు', note: 'తెలుగులో సూచనలు' },
  { value: 'Hindi', native: 'हिंदी', note: 'हिंदी में सलाह' },
  { value: 'Tamil', native: 'தமிழ்', note: 'தமிழில் வழிகாட்டல்' },
  { value: 'Kannada', native: 'ಕನ್ನಡ', note: 'ಕನ್ನಡದಲ್ಲಿ ಸಲಹೆ' },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ language?: string }>();
  const { profile, isHydrated } = useFarm();
  const [selected, setSelected] = useState(params.language ?? 'English');

  useEffect(() => {
    if (isHydrated && profile) router.replace('/(tabs)' as Href);
  }, [isHydrated, profile, router]);

  if (!isHydrated || profile) return <View style={styles.loading}><Feather name="loader" size={22} color={c.leaf} /></View>;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.hero}>
        <View style={styles.logo}><Image source={require('../assets/images/kisan-icon.png')} style={styles.logoImage} /></View>
        <Text style={styles.eyebrow}>YOUR FARM, BETTER INFORMED</Text>
        <Text style={styles.title}>Good decisions{'\n'}grow here.</Text>
        <Text style={styles.subtitle}>Practical crop guidance, weather, and farm tools made for the way you work.</Text>
      </View>
      <View style={styles.languagePanel}>
        <Text style={styles.panelTitle}>Choose your language</Text>
        <Text style={styles.panelSub}>You can change this later from your profile.</Text>
        <View style={styles.languageList}>
          {languages.map((language) => {
            const active = selected === language.value;
            return (
              <Pressable key={language.value} onPress={() => setSelected(language.value)} style={[styles.languageRow, active && styles.languageRowActive]}>
                <View style={[styles.radio, active && styles.radioActive]}>{active ? <View style={styles.radioDot} /> : null}</View>
                <View style={styles.languageCopy}>
                  <Text style={styles.languageName}>{language.value}</Text>
                  <Text style={styles.languageNote}>{language.note}</Text>
                </View>
                <Text style={styles.native}>{language.native}</Text>
              </Pressable>
            );
          })}
        </View>
        <Pressable onPress={() => router.push({ pathname: '/farmer-profile', params: { language: selected } })} style={({ pressed }) => [styles.continue, pressed && styles.pressed]}>
          <Text style={styles.continueText}>Set up my farm</Text>
          <Feather name="arrow-right" size={19} color={c.primaryForeground} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.background },
  loading: { flex: 1, backgroundColor: c.background, alignItems: 'center', justifyContent: 'center' },
  hero: { flex: 0.86, backgroundColor: c.mint, paddingHorizontal: 28, paddingTop: 28, justifyContent: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  logo: { width: 66, height: 66, borderRadius: 22, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  logoImage: { width: 54, height: 54, borderRadius: 18 },
  eyebrow: { color: c.leaf, fontFamily: 'Inter_700Bold', letterSpacing: 1.3, fontSize: 11, marginBottom: 13 },
  title: { color: c.foreground, fontFamily: 'Inter_700Bold', fontSize: 42, lineHeight: 46, letterSpacing: -1.1 },
  subtitle: { color: c.mutedForeground, fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 22, marginTop: 17, maxWidth: 310 },
  languagePanel: { backgroundColor: c.background, paddingHorizontal: 22, paddingTop: 25, paddingBottom: 22, flex: 1.14 },
  panelTitle: { color: c.foreground, fontFamily: 'Inter_700Bold', fontSize: 20 },
  panelSub: { color: c.mutedForeground, fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 6, marginBottom: 16 },
  languageList: { gap: 8 },
  languageRow: { minHeight: 56, borderRadius: 15, borderWidth: 1, borderColor: c.border, backgroundColor: c.card, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center' },
  languageRowActive: { borderColor: c.leaf, backgroundColor: c.mint },
  radio: { width: 21, height: 21, borderRadius: 11, borderWidth: 1.5, borderColor: c.input, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: c.leaf },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: c.leaf },
  languageCopy: { flex: 1, marginLeft: 11 },
  languageName: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 14 },
  languageNote: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 11, marginTop: 2 },
  native: { fontFamily: 'Inter_600SemiBold', color: c.leaf, fontSize: 15 },
  continue: { height: 54, marginTop: 18, borderRadius: 17, backgroundColor: c.leaf, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  continueText: { color: c.primaryForeground, fontFamily: 'Inter_700Bold', fontSize: 15 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
});