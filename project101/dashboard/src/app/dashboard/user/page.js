"use client";

import { useState } from "react";

export default function UserDashboard() {
    const [points, setPoints] = useState(1250);
    const [streak, setStreak] = useState(14);

    const resetPrayerPoints = async () => {
        // In a real app this would call the /backend/functions/collectPoints endpoint
        // with the user's secure authentication token
        const confirm = window.confirm("SIMULATION: Collect points for recent prayers?");
        if (confirm) {
            alert("Successfully called backend API. Validated prayer times. Adding 50 points!");
            setPoints(p => p + 50);
            setStreak(s => s + 1);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 p-6 hidden md:block">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">M</div>
                    <span className="font-bold text-lg">Masjid Al-Ikhlas</span>
                </div>
                <nav className="space-y-2">
                    <a href="#" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                        Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                        Events
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                        Donations
                    </a>
                    <a href="/login" className="flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg mt-8">
                        Log Out
                    </a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Welcome back, User</h1>
                    <p className="text-gray-500">Here is your daily prayer activity summary.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Total Points</h3>
                        <div className="text-3xl font-bold text-gray-900">{points}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Current Streak</h3>
                        <div className="text-3xl font-bold text-gray-900">{streak} Days</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Next Reward At</h3>
                        <div className="text-3xl font-bold text-gray-900">1,500 pts</div>
                    </div>
                </div>

                {/* Action Section */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm max-w-2xl">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">Prayer Collection</h2>
                    <p className="text-gray-500 mb-6">Did you complete your prayers at the Masjid today? Sync your activity to collect your points.</p>

                    <button
                        onClick={resetPrayerPoints}
                        className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    >
                        Collect Points
                    </button>

                    <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm">
                        <strong>Architecture Note:</strong> Clicking this button would trigger the backend Edge Function configured in `/backend/functions/collectPoints.js` to securely validate the time and prevent spoofing.
                    </div>
                </div>
            </main>
        </div>
    );
}
