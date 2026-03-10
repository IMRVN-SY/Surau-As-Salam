import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

export default function ProfileScreen({ navigation }) {

    const handleLogout = () => {
        // SUPABASE INTEGRATION MOCK
        // await supabase.auth.signOut();
        alert("Signing out via Supabase Auth...");
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="px-4 py-6 border-b border-gray-100 bg-white">
                <Text className="text-2xl font-bold text-gray-900">My Profile</Text>
            </View>

            <ScrollView className="flex-1">
                {/* Profile Card */}
                <View className="bg-white p-6 items-center border-b border-gray-100 mb-6">
                    <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-4">
                        <Text className="text-primary text-3xl font-bold">IM</Text>
                    </View>
                    <Text className="text-xl font-bold text-gray-900">Imran</Text>
                    <Text className="text-gray-500">imran@example.com</Text>
                </View>

                {/* Settings Links */}
                <View className="bg-white border-y border-gray-100">
                    <TouchableOpacity className="px-6 py-4 border-b border-gray-50 flex-row justify-between items-center">
                        <Text className="text-gray-900 text-base">Account Details</Text>
                        <Text className="text-gray-400">></Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="px-6 py-4 border-b border-gray-50 flex-row justify-between items-center">
                        <Text className="text-gray-900 text-base">Donation History</Text>
                        <Text className="text-gray-400">></Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="px-6 py-4 border-b border-gray-50 flex-row justify-between items-center">
                        <Text className="text-gray-900 text-base">Language (i18n)</Text>
                        <Text className="text-gray-500 text-sm">English</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="px-6 py-4 flex-row justify-between items-center">
                        <Text className="text-gray-900 text-base">Dark Mode</Text>
                        {/* Toggle mock */}
                        <View className="w-12 h-6 bg-gray-200 rounded-full" />
                    </TouchableOpacity>
                </View>

                {/* Logout */}
                <TouchableOpacity
                    onPress={handleLogout}
                    className="mx-6 mt-8 bg-white border border-red-200 rounded-xl py-4 items-center"
                >
                    <Text className="text-red-500 font-bold text-lg">Log Out</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}
