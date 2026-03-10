import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';

export default function HomeScreen() {
    const [points, setPoints] = useState(1250);
    const [streak, setStreak] = useState(14);
    const [nextPrayer] = useState({ name: 'Asr', time: '4:38 PM' });

    const handleCollectPoints = async () => {
        // SUPABASE INTEGRATION MOCK
        // In reality, this button triggers the Supabase Edge Function to validate timing against JAKIM API
        // const response = await fetch('https://[PROJECT].supabase.co/functions/v1/collectPoints', { ... })
        alert(`Calling Supabase Edge Function...\nValidating prayer timing.\n\nSuccess! 5 Points added for ${nextPrayer.name}`);
        setPoints(p => p + 5);
        setStreak(s => s + 1);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView className="flex-1 px-4 pt-6">

                {/* Header */}
                <View className="flex-row justify-between items-center mb-8">
                    <View>
                        <Text className="text-sm text-gray-500 font-medium">Assalamu'alaikum,</Text>
                        <Text className="text-2xl font-bold text-gray-900">Imran</Text>
                    </View>
                    <View className="w-12 h-12 bg-gray-200 rounded-full" />
                </View>

                {/* Stats Row */}
                <View className="flex-row justify-between space-x-4 mb-8">
                    <View className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <Text className="text-gray-500 text-sm mb-1 font-medium">Total Points</Text>
                        <Text className="text-2xl font-bold text-primary">{points}</Text>
                    </View>
                    <View className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <Text className="text-gray-500 text-sm mb-1 font-medium">Current Streak</Text>
                        <Text className="text-2xl font-bold text-gray-900">{streak} Days</Text>
                    </View>
                </View>

                {/* Prayer Action Card */}
                <View className="bg-primary pt-6 px-6 pb-6 rounded-3xl shadow-md mb-8">
                    <View className="flex-row justify-between items-start mb-6">
                        <View>
                            <Text className="text-white/80 text-sm font-medium mb-1">Next Prayer</Text>
                            <Text className="text-white text-3xl font-bold">{nextPrayer.name}</Text>
                            <Text className="text-white/90 text-lg">{nextPrayer.time}</Text>
                        </View>
                        <View className="bg-white/20 px-3 py-1 rounded-full">
                            <Text className="text-white text-xs font-bold">+5 pts</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        onPress={handleCollectPoints}
                        className="w-full bg-white rounded-xl py-4 items-center"
                    >
                        <Text className="text-primary font-bold text-lg">Collect Prayer Points</Text>
                    </TouchableOpacity>
                    <Text className="text-white/70 text-xs text-center mt-3">Points validated securely via backend Edge Functions.</Text>
                </View>

                {/* Schedule */}
                <Text className="text-lg font-bold text-gray-900 mb-4 ml-1">Today's Schedule</Text>
                <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4 mb-6">
                    <View className="flex-row justify-between">
                        <Text className="text-gray-600 font-medium">Fajr</Text>
                        <Text className="text-gray-900 font-bold">5:48 AM</Text>
                    </View>
                    <View className="h-px bg-gray-100 w-full" />
                    <View className="flex-row justify-between">
                        <Text className="text-gray-600 font-medium">Dhuhr</Text>
                        <Text className="text-gray-900 font-bold">1:15 PM</Text>
                    </View>
                    <View className="h-px bg-gray-100 w-full" />
                    <View className="flex-row justify-between">
                        <Text className="text-primary font-bold">Asr</Text>
                        <Text className="text-primary font-bold">4:38 PM</Text>
                    </View>
                    <View className="h-px bg-gray-100 w-full" />
                    <View className="flex-row justify-between">
                        <Text className="text-gray-600 font-medium">Maghrib</Text>
                        <Text className="text-gray-900 font-bold">7:22 PM</Text>
                    </View>
                    <View className="h-px bg-gray-100 w-full" />
                    <View className="flex-row justify-between">
                        <Text className="text-gray-600 font-medium">Isha</Text>
                        <Text className="text-gray-900 font-bold">8:42 PM</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
