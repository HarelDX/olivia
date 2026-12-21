import { AppText, Card, Screen } from '@/components/ui';
import { tabLabels } from '@/content/navigation';

// Placeholder — the full screen is built in a later stage (see docs/PLAN.md).
export default function PlanScreen() {
  return (
    <Screen>
      <Card tone="header">
        <AppText variant="title" accessibilityRole="header">
          {tabLabels.plan}
        </AppText>
      </Card>
    </Screen>
  );
}
