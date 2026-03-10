"use client";

import { useState } from "react";
// In a real app we'd use next/navigation router
// import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    // const router = useRouter();

    const handleLogin = (e) => {
        e.preventDefault();

        // MOCK AUTHENTICATION ROUTING
        // Strictly separated: UI only sends credentials, backend decides standard user vs admin.
        if (name.toLowerCase() === "admin" && password === "admin123") {
            alert("Authenticated as Administrator via Backend API.");
            // router.push("/dashboard/admin");
            window.location.href = "/dashboard/admin";
        } else if (name && password) {
            alert("Authenticated as Standard User via Backend API.");
            // router.push("/dashboard/user");
            window.location.href = "/dashboard/user";
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                        M
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Sign In to Dashboard</h2>
                    <p className="text-gray-500 mt-2 text-sm">Enter your Name and Password to enter</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
                            placeholder="e.g. Imran Admin"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-2.5 rounded-lg transition-colors shadow-sm"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
