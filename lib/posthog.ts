import Constants from 'expo-constants'
import PostHog from 'posthog-react-native'

const projectToken =
  process.env.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN ??
  Constants.expoConfig?.extra?.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN
const host =
  process.env.EXPO_PUBLIC_POSTHOG_HOST ??
  Constants.expoConfig?.extra?.EXPO_PUBLIC_POSTHOG_HOST

const isConfigured = Boolean(projectToken && host)

if (__DEV__ && !projectToken) {
  console.error(
    'EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
  )
}

if (__DEV__ && !host) {
  console.error(
    'EXPO_PUBLIC_POSTHOG_HOST variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once EXPO_PUBLIC_POSTHOG_HOST is configured',
  )
}

export const posthog = isConfigured
  ? new PostHog(projectToken!, {
      host: host!,
      captureAppLifecycleEvents: true,
      errorTracking: {
        autocapture: {
          console: [],
        },
      },
    })
  : null

export function getPostHog() {
  return posthog
}
