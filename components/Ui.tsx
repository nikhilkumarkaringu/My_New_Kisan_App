import { Feather } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import React, { ReactNode } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '@/constants/colors';
import { useFarm } from '@/context/FarmContext';
import { useColors } from '@/hooks/useColors';
import { actionFeedback, selectionFeedback } from '@/utils/feedback';

const c = colors.light;

export function Screen({ children, scroll = true, style }: { children: ReactNode; scroll?: boolean; style?: ViewStyle }) {
  const content = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={[styles.screen, style]}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.screen, style]}>{children}</View>
  );
  return <SafeAreaView edges={['top']} style={styles.safe}>{content}</SafeAreaView>;
}

export function AppHeader({ title, subtitle, onBack, right }: { title: string; subtitle?: string; onBack?: () => void; right?: ReactNode }) {
  const palette = useColors();
  return (
    <View style={[styles.header, { borderBottomColor: palette.border }]}>
      {onBack ? (
        <Pressable onPress={() => { selectionFeedback(); onBack(); }} hitSlop={12} style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Go back">
          <Feather name="arrow-left" size={21} color={palette.foreground} />
        </Pressable>
      ) : <Image source={require('../assets/images/kisan-icon.png')} style={styles.headerLogo} accessibilityLabel="KISAN logo" />}
      <View style={styles.headerCopy}>
        <Text style={[styles.headerTitle, { color: palette.foreground }]}>{title}</Text>
        {subtitle ? <Text style={[styles.headerSubtitle, { color: palette.mutedForeground }]}>{subtitle}</Text> : null}
      </View>
      <View style={styles.headerActions}>
        {right}
        <MenuButton />
      </View>
    </View>
  );
}

function MenuButton() {
  const router = useRouter();
  const { profile, saveProfile } = useFarm();
  const [visible, setVisible] = React.useState(false);
  const [showLanguages, setShowLanguages] = React.useState(false);
  const close = () => setVisible(false);
  const languages = ['English', 'Telugu', 'Hindi', 'Tamil', 'Kannada'];
  const currentLanguage = profile?.language ?? 'English';
  const changeLanguage = async (language: string) => {
    if (profile) {
      await saveProfile({ ...profile, language });
    } else {
      router.replace({ pathname: '/', params: { language } });
    }
    setShowLanguages(false);
    close();
  };
  return (
    <>
      <Pressable
        onPress={() => { selectionFeedback(); setVisible(true); }}
        hitSlop={10}
        style={styles.menuButton}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
      >
        <Feather name="menu" size={20} color={c.foreground} />
      </Pressable>
      <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalDismiss} onPress={close} accessibilityLabel="Close menu" />
          <View style={styles.menuSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.aboutHeader}>
              <Image source={require('../assets/images/kisan-icon.png')} style={styles.aboutLogo} />
              <View style={styles.aboutCopy}>
                <Text style={styles.aboutTitle}>KISAN</Text>
                <Text style={styles.aboutSubtitle}>Smart farming companion</Text>
              </View>
              <Pressable onPress={close} hitSlop={10} accessibilityRole="button" accessibilityLabel="Close">
                <Feather name="x" size={20} color={c.mutedForeground} />
              </Pressable>
            </View>
            <View style={styles.aboutDivider} />
            <Text style={styles.menuLabel}>ABOUT US</Text>
            <Text style={styles.aboutBody}>KISAN helps farmers make practical decisions with crop guidance, weather, field planning, and trusted scheme information.</Text>
            <View style={styles.creatorRow}>
              <View style={styles.creatorIcon}><Feather name="user" size={17} color={c.leaf} /></View>
              <View style={styles.creatorCopy}><Text style={styles.creatorLabel}>Created by</Text><Text style={styles.creatorName}>Nikhil Kumar Karingu</Text></View>
            </View>
            <Pressable
              onPress={() => Linking.openURL('mailto:nikhilkumarkaringu959@gmail.com')}
              style={({ pressed }) => [styles.emailRow, pressed && styles.pressed]}
              accessibilityRole="link"
              accessibilityLabel="Email Nikhil Kumar Karingu"
            >
              <View style={styles.creatorIcon}><Feather name="mail" size={17} color={c.leaf} /></View>
              <View style={styles.creatorCopy}><Text style={styles.creatorLabel}>Contact</Text><Text style={styles.email}>nikhilkumarkaringu959@gmail.com</Text></View>
              <Feather name="external-link" size={16} color={c.leaf} />
            </Pressable>
            <Pressable
              onPress={() => setShowLanguages((value) => !value)}
              style={({ pressed }) => [styles.menuOption, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Change language"
            >
              <View style={styles.creatorIcon}><Feather name="globe" size={17} color={c.leaf} /></View>
              <View style={styles.creatorCopy}>
                <Text style={styles.creatorLabel}>Language</Text>
                <Text style={styles.creatorName}>Change language</Text>
              </View>
              <Text style={styles.languageValue}>{currentLanguage}</Text>
              <Feather name={showLanguages ? 'chevron-up' : 'chevron-down'} size={17} color={c.mutedForeground} />
            </Pressable>
            {showLanguages ? (
              <View style={styles.languageOptions}>
                {languages.map((language) => (
                  <Pressable
                    key={language}
                    onPress={() => { selectionFeedback(); void changeLanguage(language); }}
                    style={[styles.languageOption, currentLanguage === language && styles.languageOptionActive]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: currentLanguage === language }}
                    accessibilityLabel={`Use ${language}`}
                  >
                    <Text style={[styles.languageOptionText, currentLanguage === language && styles.languageOptionTextActive]}>{language}</Text>
                    {currentLanguage === language ? <Feather name="check" size={15} color={c.leaf} /> : null}
                  </Pressable>
                ))}
              </View>
            ) : null}
            <Text style={styles.version}>KISAN Smart Farming · Version 1.0</Text>
          </View>
        </View>
      </Modal>
    </>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  const palette = useColors();
  return <Text style={[styles.sectionLabel, { color: palette.mutedForeground }]}>{children}</Text>;
}

export function PrimaryButton({ label, onPress, icon = 'arrow-right', disabled = false }: { label: string; onPress: () => void; icon?: keyof typeof Feather.glyphMap; disabled?: boolean }) {
  const palette = useColors();
  return (
    <Pressable
      onPress={onPress}
      onPressIn={actionFeedback}
      disabled={disabled}
      style={({ pressed }) => [
        styles.primaryButton,
        { backgroundColor: palette.primary },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={[styles.primaryButtonText, { color: palette.primaryForeground }]}>{label}</Text>
      <Feather name={icon} size={18} color={palette.primaryForeground} />
    </Pressable>
  );
}

export function ToolTile({ icon, label, detail, route, accent = c.mint }: { icon: keyof typeof Feather.glyphMap; label: string; detail: string; route: Href; accent?: string }) {
  const palette = useColors();
  const router = useRouter();
  return (
    <Pressable
      onPress={() => { selectionFeedback(); router.push(route); }}
      style={({ pressed }) => [styles.toolTile, { backgroundColor: palette.card, borderColor: palette.border }, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${label}`}
    >
      <View style={[styles.toolIcon, { backgroundColor: accent }]}>
        <Feather name={icon} size={21} color={palette.foreground} />
      </View>
      <Text style={[styles.toolLabel, { color: palette.foreground }]}>{label}</Text>
      <Text style={[styles.toolDetail, { color: palette.mutedForeground }]}>{detail}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const palette = useColors();
  return (
    <Pressable
      onPress={() => { selectionFeedback(); onPress(); }}
      style={[styles.chip, { borderColor: selected ? palette.primary : palette.border, backgroundColor: selected ? palette.mint : palette.card }]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
    >
      <Text style={[styles.chipText, { color: selected ? palette.primary : palette.mutedForeground }]}>{label}</Text>
    </Pressable>
  );
}

export function InfoCard({ children, accent = c.mint, style }: { children: ReactNode; accent?: string; style?: ViewStyle }) {
  const palette = useColors();
  return <View style={[styles.infoCard, { backgroundColor: palette.card, borderColor: palette.border }, style]}><View style={[styles.accentBar, { backgroundColor: accent }]} />{children}</View>;
}

export function EmptyState({ icon, title, body }: { icon: keyof typeof Feather.glyphMap; title: string; body: string }) {
  const palette = useColors();
  return (
    <View style={styles.emptyState}>
      <View style={[styles.emptyIcon, { backgroundColor: palette.secondary }]}>
        <Feather name={icon} size={25} color={palette.primary} />
      </View>
      <Text style={[styles.emptyTitle, { color: palette.foreground }]}>{title}</Text>
      <Text style={[styles.emptyBody, { color: palette.mutedForeground }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.background },
  screen: { flex: 1, backgroundColor: c.background },
  scrollContent: { paddingBottom: 32 },
  header: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 8, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, minHeight: 68 },
  headerCopy: { flex: 1, alignItems: 'center' },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: 19 },
  headerSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 12, marginTop: 3 },
  headerLogo: { width: 36, height: 36, borderRadius: 12 },
  headerActions: { minWidth: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 2 },
  iconButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  menuButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  sectionLabel: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.1, marginBottom: 12 },
  primaryButton: { minHeight: 54, borderRadius: colors.radius, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  primaryButtonText: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.45 },
  toolTile: { width: '48%', minHeight: 144, borderRadius: 18, padding: 15, borderWidth: 1, marginBottom: 12 },
  toolIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  toolLabel: { fontFamily: 'Inter_700Bold', fontSize: 14, marginBottom: 5 },
  toolDetail: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderRadius: 999, marginRight: 8 },
  chipText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  infoCard: { borderRadius: 18, borderWidth: 1, overflow: 'hidden', padding: 16, position: 'relative' },
  accentBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  emptyState: { padding: 36, alignItems: 'center' },
  emptyIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, textAlign: 'center' },
  emptyBody: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 7, maxWidth: 280 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(23,48,31,0.28)' },
  modalDismiss: { flex: 1 },
  menuSheet: { backgroundColor: c.background, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 22, paddingTop: 10, paddingBottom: 32 },
  sheetHandle: { width: 42, height: 4, borderRadius: 2, backgroundColor: c.input, alignSelf: 'center', marginBottom: 20 },
  aboutHeader: { flexDirection: 'row', alignItems: 'center' },
  aboutLogo: { width: 52, height: 52, borderRadius: 17, marginRight: 12 },
  aboutCopy: { flex: 1 },
  aboutTitle: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 20, letterSpacing: 0.5 },
  aboutSubtitle: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 12, marginTop: 3 },
  aboutDivider: { height: 1, backgroundColor: c.border, marginVertical: 19 },
  menuLabel: { fontFamily: 'Inter_700Bold', color: c.mutedForeground, fontSize: 10, letterSpacing: 1, marginBottom: 9 },
  aboutBody: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 13, lineHeight: 20 },
  creatorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  creatorIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  creatorCopy: { flex: 1 },
  creatorLabel: { fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 11 },
  creatorName: { fontFamily: 'Inter_700Bold', color: c.foreground, fontSize: 14, marginTop: 3 },
  emailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 13, paddingVertical: 4 },
  email: { fontFamily: 'Inter_600SemiBold', color: c.leaf, fontSize: 12, marginTop: 3 },
  menuOption: { flexDirection: 'row', alignItems: 'center', marginTop: 16, paddingVertical: 4 },
  languageValue: { fontFamily: 'Inter_600SemiBold', color: c.leaf, fontSize: 12, marginRight: 8 },
  languageOptions: { marginTop: 8, marginLeft: 49, gap: 6 },
  languageOption: { minHeight: 38, borderRadius: 12, borderWidth: 1, borderColor: c.border, backgroundColor: c.card, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  languageOptionActive: { borderColor: c.leaf, backgroundColor: c.mint },
  languageOptionText: { fontFamily: 'Inter_600SemiBold', color: c.mutedForeground, fontSize: 12 },
  languageOptionTextActive: { color: c.leaf },
  version: { textAlign: 'center', fontFamily: 'Inter_400Regular', color: c.mutedForeground, fontSize: 10, marginTop: 22 },
});