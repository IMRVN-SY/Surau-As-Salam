import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        // SUPABASE INTEGRATION MOCK
        // await supabase.auth.signInWithPassword({ email, password })
        alert(`Attempting login for: ${email}`);
        // navigation.navigate('MainTabs') in real flow
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1 justify-center px-6"
            >
                <View className="items-center mb-10">
                    <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-6 shadow-sm">
                        <Text className="text-white text-4xl font-bold">M</Text>
                    </View>
                    <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</Text>
                    <Text className="text-gray-500 text-base text-center">Login to Masjid Al-Ikhlas to manage your prayers and community.</Text>
                </View>

                <View className="space-y-4">
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-1 ml-1">Email</Text>
                        <TextInput
                            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-900"
                            placeholder="you@example.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View className="mb-2">
                        <Text className="text-sm font-medium text-gray-700 mb-1 ml-1">Password</Text>
                        <TextInput
                            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-900"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </View>

                    <TouchableOpacity className="items-end mb-4">
                        <Text className="text-primary font-medium">Forgot Password?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleLogin}
                        className="w-full bg-primary rounded-xl py-4 items-center shadow-sm"
                    >
                        <Text className="text-white font-bold text-lg">Sign In</Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-row justify-center mt-8">
                    <Text className="text-gray-500 text-base">Don't have an account? </Text>
                    <TouchableOpacity>
                        <Text className="text-primary font-bold text-base">Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
