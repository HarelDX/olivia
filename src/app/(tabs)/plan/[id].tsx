import { router, useLocalSearchParams } from 'expo-router';

import { View } from 'react-native';
import { AppText, BackLink, Button, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { findTask } from '@/content/tasks';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

/** Task page for tasks whose full page is not built yet: "למה עכשיו" + "שימי לב" + mark done. */
export default function TaskPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = findTask(id);
  const { doneTaskIds, toggleTask } = useStore();
  if (!task) return null;
  const done = doneTaskIds.has(task.id);

  return (
    <Screen
      edges={['top']}
      footer={
        <Button
          title={done ? texts.tasks.markedDone : texts.tasks.markDone}
          variant={done ? 'secondary' : 'primary'}
          onPress={() => toggleTask(task.id)}
          accessibilityState={{ checked: done }}
        />
      }
    >
      <BackLink label={texts.tasks.backToTasks} onPress={() => router.navigate('/plan')} />
      <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, lineHeight: 34 }}>
        {task.title.replace(/^\d+\.\s*/, '')}
      </AppText>
      {task.why ? (
        <View style={{ gap: 6 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 17 }}>{texts.tasks.whyNow}</AppText>
          <AppText color="textSecondary" style={{ fontSize: 16, lineHeight: 24 }}>{task.why}</AppText>
        </View>
      ) : null}
      {task.attention?.length ? (
        <View style={{ backgroundColor: colors.beige, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 6 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{texts.guests.attention}</AppText>
          {task.attention.map((a) => (
            <AppText key={a} style={{ fontSize: 15, lineHeight: 22 }}>• {a}</AppText>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}
