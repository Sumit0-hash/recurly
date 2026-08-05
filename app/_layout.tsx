import "@/global.css";
import { SplashScreen, Stack } from "expo-router";
import {useFonts} from "expo-font"
import { useEffect } from "react";
import { ClerkProvider, useAuth, useUser } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { getPostHog } from '@/lib/posthog';
import { PostHogErrorBoundary, PostHogProvider } from 'posthog-react-native';

SplashScreen.preventAutoHideAsync();
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file');
}

function PostHogIdentity() {
  const { isLoaded, userId } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (!isLoaded || !userId) {
      return;
    }

    const email = user?.primaryEmailAddress?.emailAddress;
    if (email) {
      getPostHog()?.identify(userId, { $set: { email } });
      return;
    }

    getPostHog()?.identify(userId);
  }, [isLoaded, user?.primaryEmailAddress?.emailAddress, userId]);

  return null;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'sans-regular': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
    'sans-bold': require('../assets/fonts/PlusJakartaSans-Bold.ttf'),
    'sans-medium': require('../assets/fonts/PlusJakartaSans-Medium.ttf'),
    'sans-semibold': require('../assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    'sans-extrabold': require('../assets/fonts/PlusJakartaSans-ExtraBold.ttf'),
    'sans-light': require('../assets/fonts/PlusJakartaSans-Light.ttf'),
  })

  useEffect(()=>{
    if(fontsLoaded){
      SplashScreen.hideAsync()
    }
  },[fontsLoaded])

  if(!fontsLoaded) return null;

  const app = (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <PostHogIdentity />
      <Stack screenOptions={{headerShown:false}}/>
    </ClerkProvider>
  )

  const client = getPostHog()
  return client ? (
    <PostHogProvider client={client}>
      <PostHogErrorBoundary>{app}</PostHogErrorBoundary>
    </PostHogProvider>
  ) : (
    app
  )
}