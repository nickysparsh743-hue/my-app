"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    UserPlus,
    Lock,
    Mail,
    User,
    Eye,
    EyeOff,
    CheckCircle,
    Building
} from "lucide-react";

export default function Register() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        institution: "",
        department: "",
        agreeTerms: false
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (!formData.agreeTerms) {
            setError("You must agree to the terms and conditions");
            return;
        }

        setIsSubmitting(true);

        // Mock registration
        setTimeout(() => {
            const mockUser = {
                id: Date.now().toString(),
                name: formData.name,
                email: formData.email,
                role: 'AUTHOR',
                status: 'ACTIVE',
                institution: formData.institution,
                department: formData.department
            };

            // Store in localStorage (don't store password)
            localStorage.setItem('user', JSON.stringify(mockUser));
            localStorage.setItem('isAuthenticated', 'true');

            alert("Registration successful! You can now submit articles.");
            router.push('/my-submissions');
            setIsSubmitting(false);
        }, 1500);
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white font-sans">
            <div className="container mx-auto px-4 py-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-2 rounded-full mb-6">
                        <UserPlus size={16} className="text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">AUTHOR REGISTRATION</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                        Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Scholar Community</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Create your account to submit manuscripts, track submissions, and engage with peer review
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl">

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                                <div className="flex items-center space-x-3">
                                    <span className="text-red-700">{error}</span>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Name Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <User size={16} className="text-slate-400" />
                                        <span>Full Name</span>
                                    </div>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Dr. Jane Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Email Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Mail size={16} className="text-slate-400" />
                                        <span>Academic Email</span>
                                    </div>
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="j.doe@university.edu"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Institution Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Building size={16} className="text-slate-400" />
                                        <span>Institution / Affiliation</span>
                                    </div>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="University of Example"
                                    value={formData.institution}
                                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Department Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Department
                                </label>
                                <input
                                    type="text"
                                    placeholder="Department of Philosophy"
                                    value={formData.department}
                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Password Field */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Lock size={16} className="text-slate-400" />
                                        <span>Password</span>
                                    </div>
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        placeholder="••••••••"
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

                            {/* Confirm Password */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Terms Checkbox */}
                            <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    checked={formData.agreeTerms}
                                    onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
                                />
                                <label htmlFor="terms" className="text-sm text-slate-700">
                                    I agree to the{" "}
                                    <Link href="/terms" className="text-blue-600 hover:text-blue-800 font-medium">
                                        Terms of Service
                                    </Link>{" "}
                                    and{" "}
                                    <Link href="/privacy" className="text-blue-600 hover:text-blue-800 font-medium">
                                        Privacy Policy
                                    </Link>
                                    . I confirm that I am submitting original work and will comply with ethical guidelines.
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
                                        <span>Creating Account...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center space-x-2">
                                        <UserPlus size={20} />
                                        <span>Create Scholar Account</span>
                                    </div>
                                )}
                            </button>
                        </form>

                        {/* Login Link */}
                        <div className="mt-8 pt-8 border-t border-slate-200 text-center">
                            <p className="text-slate-600">
                                Already have an account?{" "}
                                <Link href="/accounts/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                                    Sign in here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}