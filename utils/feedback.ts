import * as Haptics from 'expo-haptics';

export function selectionFeedback() {
  void Haptics.selectionAsync().catch(() => undefined);
}

export function actionFeedback() {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
}