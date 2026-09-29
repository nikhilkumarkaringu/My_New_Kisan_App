import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppHeader, Chip, InfoCard, Screen, SectionLabel } from '@/components/Ui';
import colors from '@/constants/colors';

const c = colors.light;
const states = ['Telangana', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu', 'Maharashtra'];
const schemes: Record<string, { name: string; type: string; summary: string; documents: string; url: string }[]> = {
  Telangana: [
    { name: 'PM-KISAN', type: 'Income support', summary: 'Direct income support for eligible landholding farmer families, subject to official verification.', documents: 'Aadhaar · Land records · Bank account', url: 'https://pmkisan.gov.in' },
    { name: 'Rythu Bharosa', type: 'State support', summary: 'State agriculture support information and announcements for Telangana farmers.', documents: 'Land passbook · Aadhaar · Bank details', url: 'https://rythubharosa.telangana.gov.in' },
    { name: 'PM Fasal Bima Yojana', type: 'Crop insurance', summary: 'Crop insurance support for notified crops and seasons. Enrolment windows vary.', documents: 'Aadhaar · Sowing declaration · Land record', url: 'https://pmfby.gov.in' },
  ],
  'Andhra Pradesh': [
    { name: 'PM-KISAN', type: 'Income support', summary: 'Direct income support for eligible landholding farmer families, subject to official verification.', documents: 'Aadhaar · Land records · Bank account', url: 'https://pmkisan.gov.in' },
    { name: 'PM Fasal Bima Yojana', type: 'Crop insurance', summary: 'Crop insurance support for notified crops and seasons. Enrolment windows vary.', documents: 'Aadhaar · Sowing declaration · Land record', url: 'https://pmfby.gov.in' },
    { name: 'Agriculture Department AP', type: 'State support', summary: 'Use the official state agriculture portal for current subsidies and scheme notices.', documents: 'Aadhaar · Land passbook · Bank details', url: 'https://apagrisnet.gov.in' },
  ],
  Karnataka: [
    { name: 'PM-KISAN', type: 'Income support', summary: 'Direct income support for eligible landholding farmer families, subject to official verification.', documents: 'Aadhaar · Land records · Bank account', url: 'https://pmkisan.gov.in' },
    { name: 'PM Fasal Bima Yojana', type: 'Crop insurance', summary: 'Crop insurance support for notified crops and seasons. Enrolment windows vary.', documents: 'Aadhaar · Sowing declaration · Land record', url: 'https://pmfby.gov.in' },
    { name: 'Karnataka Agriculture', type: 'State support', summary: 'Check the official agriculture department portal for state programmes and notices.', documents: 'Aadhaar · Land passbook · Bank details', url: 'https://raitamitra.karnataka.gov.in' },
  ],
  'Tamil Nadu': [
    { name: 'PM-KISAN', type: 'Income support', summary: 'Direct income support for eligible landholding farmer families, subject to official verification.', documents: 'Aadhaar · Land records · Bank account', url: 'https://pmkisan.gov.in' },
    { name: 'PM Fasal Bima Yojana', type: 'Crop insurance', summary: 'Crop insurance support for notified crops and seasons. Enrolment windows vary.', documents: 'Aadhaar · Sowing declaration · Land record', url: 'https://pmfby.gov.in' },
    { name: 'Tamil Nadu Agriculture', type: 'State support', summary: 'Check the official department portal for current state support and applications.', documents: 'Aadhaar · Land passbook · Bank details', url: 'https://www.tnagrisnet.tn.gov.in' },
  ],
  Maharashtra: [
    { name: 'PM-KISAN', type: 'Income support', summary: 'Direct income support for eligible landholding farmer families, subject to official verification.', documents: 'Aadhaar · Land records · Bank account', url: 'https://pmkisan.gov.in' },
    { name: 'PM Fasal Bima Yojana', type: 'Crop insurance', summary: 'Crop insurance support for notified crops and seasons. Enrolment windows vary.', documents: 'Aadhaar · Sowing declaration · Land record', url: 'https://pmfby.gov.in' },
    { name: 'MahaDBT Farmer', type: 'Input support', summary: 'State application platform for agriculture benefits and input assistance.', documents: 'Aadhaar · Land passbook · Bank details', url: 'https://mahadbt.maharashtra.gov.in' },
  ],
};
export default function GovernmentSchemesScreen() {
  const router = useRouter(); const [state, setState] = useState('Telangana');
  return <Screen><AppHeader title="Govt schemes" subtitle="Start with official sources" onBack={() => router.back()} right={<Feather name="file-text" size={19} color={c.leaf} />} /><View style={styles.content}><SectionLabel>YOUR STATE</SectionLabel><View style={styles.chips}>{states.map((item) => <Chip key={item} label={item} selected={item === state} onPress={() => setState(item)} />)}</View><View style={styles.note}><Feather name="shield" size={16} color={c.leaf} /><Text style={styles.noteText}>We link to official portals. Verify deadlines and eligibility there before applying.</Text></View><Text style={styles.resultTitle}>Useful starting points</Text>{schemes[state].map((scheme) => <InfoCard key={scheme.name} accent={scheme.type === 'Income support' ? c.leaf : c.fieldStrong} style={styles.card}><View style={styles.cardTop}><View style={styles.schemeIcon}><Feather name={scheme.type === 'Crop insurance' ? 'umbrella' : 'file-text'} size={18} color={c.leaf} /></View><View style={styles.schemeCopy}><Text style={styles.name}>{scheme.name}</Text><Text style={styles.type}>{scheme.type}</Text></View></View><Text style={styles.summary}>{scheme.summary}</Text><Text style={styles.documents}><Text style={styles.documentsLabel}>Keep ready: </Text>{scheme.documents}</Text><Pressable onPress={() => Linking.openURL(scheme.url)} style={styles.link}><Text style={styles.linkText}>Open official portal</Text><Feather name="external-link" size={15} color={c.leaf} /></Pressable></InfoCard>)}</View></Screen>;
}
const styles = StyleSheet.create({ content: { padding: 20 }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 }, note: { padding: 13, borderRadius: 15, backgroundColor: c.mint, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 24 }, noteText: { flex: 1, fontFamily: 'Inter_500Medium', color: c.secondaryForeground, fontSize: 11, lineHeight: 16 }, resultTitle: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 19, marginBottom: 13 }, card: { marginBottom: 11, paddingLeft: 18 }, cardTop: { flexDirection: 'row', alignItems: 'center' }, schemeIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center', marginRight: 11 }, schemeCopy: { flex: 1 }, name: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 15 }, type: { fontFamily: 'Inter_600SemiBold', color: c.leaf, fontSize: 10, marginTop: 4 }, summary: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 12, lineHeight: 18, marginTop: 14 }, documents: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 11, lineHeight: 17, marginTop: 11 }, documentsLabel: { fontFamily: 'Inter_700Bold', color: c.foreground }, link: { marginTop: 14, borderTopWidth: 1, borderTopColor: c.border, paddingTop: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, linkText: { fontFamily: 'Inter_700Bold', color: c.leaf, fontSize: 12 } });