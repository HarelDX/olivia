import { Redirect } from 'expo-router';

// Mockup: every session starts from the opening screen.
export default function Index() {
  return <Redirect href="/onboarding" />;
}
