"use client";

export default function AdminDashboard() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white p-6 hidden md:block">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-bold">M</div>
                    <span className="font-bold text-lg">Admin DB</span>
                </div>
                <nav className="space-y-2">
                    <a href="#" className="flex items-center gap-3 px-3 py-2 bg-white/10 rounded-lg font-medium">
                        Overview
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
                        Users
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
                        Donations
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
                        System Logs
                    </a>
                    <a href="/login" className="flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg mt-8">
                        Log Out
                    </a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="mb-8">
                    <div className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold mb-3">ADMINISTRATOR</div>
                    <h1 className="text-2xl font-bold text-gray-900">System Overview</h1>
                    <p className="text-gray-500">Analytics and management for Masjid Al-Ikhlas.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Total Users</h3>
                        <div className="text-2xl font-bold text-gray-900">1,247</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Monthly Donations</h3>
                        <div className="text-2xl font-bold text-gray-900">RM 24,580</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">Active Events</h3>
                        <div className="text-2xl font-bold text-gray-900">12</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-1">API Health</h3>
                        <div className="text-2xl font-bold text-green-600">99.9%</div>
                    </div>
                </div>

                {/* Data Table Mock */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                        <h2 className="font-semibold text-gray-900">Recent Transactions (Backend API)</h2>
                    </div>
                    <table className="w-full text-left text-sm">
                        <thead className="text-gray-500 bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 font-medium">User</th>
                                <th className="px-6 py-3 font-medium">Action</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr>
                                <td className="px-6 py-4">user_1234</td>
                                <td className="px-6 py-4">Collected Asr Points</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Verified</span></td>
                                <td className="px-6 py-4 text-gray-500">2 mins ago</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4">anon_user</td>
                                <td className="px-6 py-4">Donation (RM 50.00)</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Completed</span></td>
                                <td className="px-6 py-4 text-gray-500">15 mins ago</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4">user_8821</td>
                                <td className="px-6 py-4">Collected Fajr Points</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">Rejected (Late)</span></td>
                                <td className="px-6 py-4 text-gray-500">1 hour ago</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
