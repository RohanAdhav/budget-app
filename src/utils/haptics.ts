import * as Haptics from "expo-haptics";

// Small physical feedback. Never lets a failure (no vibration hardware, a browser
// without support) break the action the user actually asked for.
const safely = (run: () => Promise<void>) => {
  run().catch(() => {});
};

export const tapFeedback = () =>
  safely(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));

export const successFeedback = () =>
  safely(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  );

export const warningFeedback = () =>
  safely(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
  );
