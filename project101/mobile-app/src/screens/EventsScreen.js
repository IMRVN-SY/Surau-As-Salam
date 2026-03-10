import React from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';

export default function EventsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-6 border-b border-gray-100 bg-white">
                <Text className="text-2xl font-bold text-gray-900">Masjid Events</Text>
            </View>
            <ScrollView className="flex-1 px-4 pt-6">

                {/* Featured Event */}
                <TouchableOpacity className="bg-primary rounded-2xl p-6 shadow-sm mb-6">
                    <View className="bg-white/20 self-start px-3 py-1 rounded-full mb-4">
                        <Text className="text-white text-xs font-bold">Khutbah Today</Text>
                    </View>
                    <Text className="text-white text-2xl font-bold mb-1">Friday Prayers</Text>
                    <Text className="text-white/80 text-sm">Every Friday at 1:00 PM</Text>
                </TouchableOpacity>

                {/* Regular Event List */}
                <View className="space-y-4">
                    <TouchableOpacity className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex-row items-center">
                        <View className="w-12 h-12 bg-blue-50 rounded-lg items-center justify-center mr-4">
                            <Text className="text-blue-600 font-bold">8</Text>
                            <Text className="text-blue-600 text-xs">Mar</Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-gray-900 font-bold text-lg">Quran Study Circle</Text>
                            <Text className="text-gray-500 text-sm">Main Hall • 8:00 PM</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex-row items-center">
                        <View className="w-12 h-12 bg-purple-50 rounded-lg items-center justify-center mr-4">
                            <Text className="text-purple-600 font-bold">15</Text>
                            <Text className="text-purple-600 text-xs">Mar</Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-gray-900 font-bold text-lg">Community Iftar</Text>
                            <Text className="text-gray-500 text-sm">Dining Area • 7:15 PM</Text>
                        </View>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
