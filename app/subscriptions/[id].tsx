import { View, Text } from 'react-native'
import React from 'react'
import { Link, useLocalSearchParams } from 'expo-router'
import { SafeAreaView as RNSafeAreaView, SafeAreaView } from "react-native-safe-area-context";

const SubscriptionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    return (
        <SafeAreaView className='flex-1 bg-background p-5'>
            <Text>Subscription Details: {id}</Text>
            <Link href="/">Go Back</Link>
        </SafeAreaView>
    )
}

export default SubscriptionDetails