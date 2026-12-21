import { Tabs } from 'expo-router';
import { HomeIcon, PersonalIcon, PlanIcon, StoreIcon } from '@/components/icons/TabIcons';
import { TabIcon } from '@/components/icons/TabIcon';
import { tabLabels } from '@/content/navigation';
import { colors, fonts } from '@/theme';

/** Bottom menu: בית · תכנון · חנות · אישי (first tab sits on the right in RTL). */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.warmDark,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.line,
          minHeight: 64,
        },
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 13, marginTop: 2 },
        tabBarItemStyle: { minHeight: 48 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: tabLabels.home,
          tabBarAccessibilityLabel: tabLabels.home,
          tabBarIcon: ({ color, focused }) => <TabIcon Icon={HomeIcon} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="plan"
        options={{
          title: tabLabels.plan,
          tabBarAccessibilityLabel: tabLabels.plan,
          tabBarIcon: ({ color, focused }) => <TabIcon Icon={PlanIcon} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="store"
        options={{
          title: tabLabels.store,
          tabBarAccessibilityLabel: tabLabels.store,
          tabBarIcon: ({ color, focused }) => <TabIcon Icon={StoreIcon} color={color} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="personal"
        options={{
          title: tabLabels.personal,
          tabBarAccessibilityLabel: tabLabels.personal,
          tabBarIcon: ({ color, focused }) => <TabIcon Icon={PersonalIcon} color={color} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
