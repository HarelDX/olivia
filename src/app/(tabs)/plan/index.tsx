import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { TaskCheckbox } from '@/components/TaskCheckbox';
import { AppText, Screen } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { stages, type Task } from '@/content/tasks';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.tasks;

function taskHref(task: Task): Href {
  if (task.kind === 'guests') return '/plan/guests';
  if (task.kind === 'venue') return '/plan/venue';
  if (task.kind === 'photo') return '/plan/photo';
  return { pathname: '/plan/[id]', params: { id: task.id } };
}

function TaskRow({ task, last }: { task: Task; last: boolean }) {
  const { doneTaskIds, toggleTask } = useStore();
  const done = doneTaskIds.has(task.id);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.divider }}>
      <TaskCheckbox checked={done} onToggle={() => toggleTask(task.id)} label={task.title} />
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={task.title}
        onPress={() => router.push(taskHref(task))}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 52, paddingVertical: 10, gap: 8 }}
      >
        <View style={{ flex: 1 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 16, textDecorationLine: done ? 'line-through' : 'none' }}>{task.title}</AppText>
          {task.subtitle ? <AppText color="textSecondary" style={{ fontSize: 13 }}>{task.subtitle}</AppText> : null}
        </View>
        <Icon name="chevronLeft" color={colors.taupe} size={18} />
      </Pressable>
    </View>
  );
}

export default function Plan() {
  const { doneTaskIds } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [current, ...later] = stages;
  const doneInCurrent = current.tasks.filter((x) => doneTaskIds.has(x.id)).length;

  return (
    <Screen edges={['top']}>
      <View style={{ gap: 2 }}>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>{t.section}</AppText>
        <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28 }}>{t.title}</AppText>
      </View>

      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 17 }}>{current.title}</AppText>
          <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 14 }}>
            {current.range} · {fill(t.progressOf, { done: doneInCurrent, total: current.tasks.length })}
          </AppText>
        </View>
        <View style={{ backgroundColor: colors.card, borderRadius: 18 }}>
          {current.tasks.map((task, i) => (
            <TaskRow key={task.id} task={task} last={i === current.tasks.length - 1} />
          ))}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 17 }}>{t.nextStages}</AppText>
        <View style={{ backgroundColor: colors.card, borderRadius: 18 }}>
          {later.map((stage, i) => {
            const isOpen = open === stage.id;
            const last = i === later.length - 1;
            return (
              <View key={stage.id} style={{ borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.divider }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                  onPress={() => setOpen(isOpen ? null : stage.id)}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, paddingHorizontal: 14 }}
                >
                  <AppText style={{ fontFamily: fonts.semibold, fontSize: 15 }}>{stage.title}</AppText>
                  <View style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}>
                    <Icon name="chevronDown" color={colors.taupe} size={18} />
                  </View>
                </Pressable>
                {isOpen && (
                  <View style={{ borderTopWidth: 1, borderTopColor: colors.divider }}>
                    {stage.tasks.map((task, j) => (
                      <TaskRow key={task.id} task={task} last={j === stage.tasks.length - 1} />
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}
