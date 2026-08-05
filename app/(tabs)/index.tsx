import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import { HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import { useUser } from "@clerk/expo";
import dayjs from "dayjs";
import { Link } from "expo-router";
import { useState } from "react";
import { View, Text, Pressable, Image, FlatList, ScrollView } from "react-native";
import { SafeAreaView as RNSafeAreaView, SafeAreaView } from "react-native-safe-area-context";
import { getPostHog } from "@/lib/posthog";



export default function Home() {
    const { user } = useUser();
    const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<string | null>(null);

    const handleSubscriptionPress = (subscription: typeof HOME_SUBSCRIPTIONS[number]) => {
        const isExpanding = expandedSubscriptionId !== subscription.id;
        setExpandedSubscriptionId(isExpanding ? subscription.id : null);

        if (isExpanding) {
            getPostHog()?.capture('subscription_details_expanded', {
                subscription_category: subscription.category ?? subscription.plan ?? 'unknown',
                billing_interval: subscription.billing,
                subscription_status: subscription.status ?? 'unknown',
            });
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background p-5">

            <FlatList
                ListHeaderComponent={() => (
                    <>
                        <View className="home-header">
                            <View className="home-user">
                                <Image source={user?.imageUrl ? { uri: user.imageUrl } : images.avatar} className="home-avatar" />
                                <Text className="home-user-name">{user?.firstName || user?.fullName || HOME_USER.name}</Text>
                            </View>
                            <Image source={icons.add} className="home-add-icon" />
                        </View>

                        <View className="home-balance-card">
                            <Text className="home-balance-label">Balance</Text>

                            <View className="home-balance-row">
                                <Text className="home-balance-amount">
                                    {formatCurrency(HOME_BALANCE.amount)}
                                </Text>
                                <Text className="home-balance-date">
                                    {dayjs(HOME_BALANCE.nextRenewalDate).format("MMM/DD")}
                                </Text>
                            </View>
                        </View>

                        <View className="mb-5">
                            <ListHeading title="Upcoming" />
                            <FlatList
                                data={UPCOMING_SUBSCRIPTIONS}
                                renderItem={({ item }) => (
                                    <UpcomingSubscriptionCard {...item} />
                                )}
                                keyExtractor={(item) => item.id}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                ListEmptyComponent={<Text className="home-empty-state">Np upcoming renewals yet.</Text>}
                            />
                        </View>
                        <ListHeading title="All Subscriptions" />

                    </>
                )}
                data={HOME_SUBSCRIPTIONS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <SubscriptionCard {...item}
                        expanded={expandedSubscriptionId === item.id}
                        onPress={() => handleSubscriptionPress(item)}
                    />)}
                extraData={expandedSubscriptionId}
                ItemSeparatorComponent={() => <View className="h-4" />}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text className="home-empty-state">No subscriptions yet.</Text>}
                contentContainerClassName="pb-30"
            />



        </SafeAreaView>
    );
}