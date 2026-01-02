"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    LogIn,
    Mail,
    Lock,
    Eye,
    EyeOff,
    AlertCircle,
    Sparkles
} from "lucide-react";

// Mock users for development
const MOCK_USERS = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'ADMIN',
        institution: 'Journal of Social Philosophy'
    },
    {
        id: '2',
        name: 'Author User',
        email: 'author@example.com',
        password: 'author123',
        role: 'AUTHOR',
        institution: 'University of Example'
    }
];

export default function Login() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        // Mock authentication
        setTimeout(() => {
            const user = MOCK_USERS.find(u =>
                u.email === formData.email && u.password === formData.password
            );

            if (user) {
                // Store user info (without password)
                const { password, ...userWithoutPassword } = user;
                localStorage.setItem('user', JSON.stringify(userWithoutPassword));
                localStorage.setItem('isAuthenticated', 'true');

                // Redirect based on role
                if (user.role === 'ADMIN') {
                    router.push('/admin/dashboard');
                } else {
                    router.push('/my-submissions');
                }
            } else {
                setError("Invalid email or password. Try: admin@example.com / admin123");
                setIsSubmitting(false);
            }
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 to-white font-sans">
            <div className="container mx-auto px-4 py-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-2 rounded-full mb-6">
                        <LogIn size={16} className="text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">AUTHOR LOGIN</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                        Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Scholar</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Access your submissions, track reviews, and manage your author profile
                    </p>
                </div>

                <div className="max-w-md mx-auto">
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl">

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                                <div className="flex items-center space-x-3">
                                    <AlertCircle className="text-red-500" size={20} />
                                    <span className="text-red-700">{error}</span>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Email Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Mail size={16} className="text-slate-400" />
                                        <span>Email Address</span>
                                    </div>
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="admin@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Password Field */}
                            <div className="group">
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-medium text-slate-700">
                                        <div className="flex items-center space-x-2">
                                            <Lock size={16} className="text-slate-400" />
                                            <span>Password</span>
                                        </div>
                                    </label>
                                    <button
                                        type="button"
                                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        placeholder="admin123"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center space-x-3">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="remember" className="text-sm text-slate-700">
                                    Remember this device for 30 days
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 ${isSubmitting
                                        ? 'bg-gradient-to-r from-slate-400 to-slate-500 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98]'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Signing In...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center space-x-2">
                                        <LogIn size={20} />
                                        <span>Access Author Portal</span>
                                    </div>
                                )}
                            </button>
                        </form>

                        {/* Demo Accounts */}
                        <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                                <Sparkles size={16} className="text-blue-600" />
                                <span className="text-sm font-medium text-blue-700">Demo Accounts</span>
                            </div>
                            <div className="text-sm text-slate-600 space-y-1">
                                <p>Admin: admin@example.com / admin123</p>
                                <p>Author: author@example.com / author123</p>
                            </div>
                        </div>

                        {/* Registration Link */}
                        <div className="mt-8 pt-8 border-t border-slate-200 text-center">
                            <p className="text-slate-600 mb-3">
                                New to the Journal of Social Philosophy?
                            </p>
                            <Link
                                href="/accounts/register"
                                className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-semibold"
                            >
                                <span>Create an Author Account</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}