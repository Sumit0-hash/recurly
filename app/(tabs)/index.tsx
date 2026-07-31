import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView as RNSafeAreaView, SafeAreaView } from "react-native-safe-area-context";


export default function Home() {
    return (
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Recurly!
            </Text>
            <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">
            Go to Onboarding
            </Link>
            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">
            Go to Sign In
            </Link>
            <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">
            Go to Sign Up
            </Link>
            <Link href="/subscriptions/spotify">Spotify Subscription</Link>
            <Link href={{
                    pathname:"/subscriptions/[id]",
                    params:{id:"claude"}
                }}
                >
                    Claude Max Subscription</Link>
            
        </SafeAreaView>
    );
}