import { Tabs } from 'expo-router';
import { Text, type ColorValue } from 'react-native';
import { Icon, type IconName } from '@/components/icons/Icon';
import { texts } from '@/content/texts';
import { colors, fonts } from '@/theme';

const tab = (title: string, icon: IconName) => ({
  title,
  tabBarAccessibilityLabel: title,
  tabBarIcon: ({ color }: { color: ColorValue }) => <Icon name={icon} color={color} size={22} />,
  tabBarLabel: ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Text style={{ color, fontSize: 14, fontFamily: focused ? fonts.bold : fonts.semibold }}>{title}</Text>
  ),
});

/** Bottom menu as in the storyboard: בית · תכנון · חנות · אישי (first tab on the right in RTL). */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.track, minHeight: 64 },
        tabBarItemStyle: { minHeight: 48 },
      }}
    >
      <Tabs.Screen name="index" options={tab(texts.tabs.home, 'home')} />
      <Tabs.Screen name="plan" options={tab(texts.tabs.plan, 'calendar')} />
      <Tabs.Screen name="store" options={tab(texts.tabs.store, 'bag')} />
      <Tabs.Screen name="personal" options={tab(texts.tabs.personal, 'person')} />
    </Tabs>
  );
}
