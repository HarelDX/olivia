import { I18nManager, Platform } from 'react-native';

/**
 * Hebrew-only app: force right-to-left layout.
 *
 * Native builds get RTL from the expo-localization config plugin
 * (`forcesRTL` in app.json). This call covers Expo Go and dev clients,
 * where the change applies from the next app launch.
 * On web, the document direction is set directly.
 */
export function ensureRTL() {
  if (Platform.OS === 'web') {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'he';
    }
    return;
  }
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
  }
}
