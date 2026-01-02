"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    User,
    Mail,
    Building,
    Globe,
    Edit,
    Save,
    Award,
    BookOpen,
    Calendar,
    Shield
} from "lucide-react";
import {
    getCurrentUser,
    isAuthenticated,
    getUserArticles
} from "@/lib/mock-data";

export default function Profile() {
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState(null);
    const [userArticles, setUserArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        institution: "",
        department: "",
        orcid: "",
        bio: "",
        expertise: []
    });

    useEffect(() => {
        // Check authentication
        if (!isAuthenticated()) {
            router.push('/accounts/login');
            return;
        }

        const currentUser = getCurrentUser();
        if (!currentUser) {
            router.push('/accounts/login');
            return;
        }

        setUser(currentUser);
        setProfile({
            name: currentUser.name || "",
            email: currentUser.email || "",
            institution: currentUser.institution || "",
            department: currentUser.department || "",
            orcid: currentUser.orcid || "",
            bio: currentUser.bio || "Senior researcher specializing in social philosophy and ethics.",
            expertise: currentUser.expertise || ["Social Philosophy", "Ethics"]
        });

        // Load user's articles
        const articles = getUserArticles(currentUser.id);
        setUserArticles(articles);
        setLoading(false);
    }, [router]);

    const handleSave = () => {
        // Update localStorage
        const updatedUser = { ...user, ...profile };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditing(false);
        setUser(updatedUser);
        alert("Profile updated successfully!");
    };

    const getStatusCount = (status) => {
        return userArticles.filter(article => article.status === status).length;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Author Profile</h1>
                    <p className="text-gray-600">Manage your personal and professional information</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column - Profile Card */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Profile Summary */}
                        <div className="bg-white rounded-xl border shadow-sm p-6">
                            <div className="text-center">
                                <div className="h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                                <p className="text-gray-600">{user?.institution}</p>

                                <div className="mt-4">
                                    <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                        {user?.role === 'ADMIN' ? 'Administrator' : 'Author'}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 space-y-4">
                                <div className="flex items-center space-x-3">
                                    <Mail className="text-gray-400" size={18} />
                                    <span className="text-sm text-gray-600">{user?.email}</span>
                                </div>
                                {user?.department && (
                                    <div className="flex items-center space-x-3">
                                        <Building className="text-gray-400" size={18} />
                                        <span className="text-sm text-gray-600">{user.department}</span>
                                    </div>
                                )}
                                {user?.orcid && (
                                    <div className="flex items-center space-x-3">
                                        <Award className="text-gray-400" size={18} />
                                        <span className="text-sm text-gray-600">ORCID: {user.orcid}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Statistics */}
                        <div className="bg-white rounded-xl border shadow-sm p-6">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center space-x-2">
                                <BookOpen size={18} className="text-blue-600" />
                                <span>Publication Statistics</span>
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Total Submissions</span>
                                    <span className="font-semibold">{userArticles.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Under Review</span>
                                    <span className="font-semibold text-blue-600">{getStatusCount('UNDER_REVIEW')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Approved</span>
                                    <span className="font-semibold text-green-600">{getStatusCount('APPROVED')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Published</span>
                                    <span className="font-semibold text-purple-600">{getStatusCount('APPROVED')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Edit Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl border shadow-sm p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Profile Information</h2>
                                <button
                                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    {isEditing ? <Save size={18} /> : <Edit size={18} />}
                                    <span>{isEditing ? "Save Changes" : "Edit Profile"}</span>
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <div className="flex items-center space-x-2">
                                            <User size={16} className="text-gray-400" />
                                            <span>Full Name</span>
                                        </div>
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.name}
                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Mail size={16} className="text-gray-400" />
                                            <span>Email Address</span>
                                        </div>
                                    </label>
                                    <input
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* Institution */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Building size={16} className="text-gray-400" />
                                            <span>Institution</span>
                                        </div>
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.institution}
                                        onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* Department */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Department
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.department}
                                        onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* ORCID */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Award size={16} className="text-gray-400" />
                                            <span>ORCID iD</span>
                                        </div>
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.orcid}
                                        onChange={(e) => setProfile({ ...profile, orcid: e.target.value })}
                                        disabled={!isEditing}
                                        placeholder="0000-0000-0000-0000"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* Bio */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Biography
                                    </label>
                                    <textarea
                                        value={profile.bio}
                                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                        disabled={!isEditing}
                                        rows="4"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                                    />
                                </div>

                                {/* Expertise */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Research Expertise
                                    </label>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {profile.expertise.map((topic, index) => (
                                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                    {isEditing && (
                                        <input
                                            type="text"
                                            placeholder="Add expertise areas separated by commas"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && e.target.value.trim()) {
                                                    const newExpertise = [...profile.expertise, e.target.value.trim()];
                                                    setProfile({ ...profile, expertise: newExpertise });
                                                    e.target.value = '';
                                                }
                                            }}
                                        />
                                    )}
                                </div>
                            </div>

                            {/* Security Note */}
                            <div className="mt-8 p-4 bg-gray-50 rounded-lg border">
                                <div className="flex items-start space-x-3">
                                    <Shield className="text-gray-400 mt-0.5" size={18} />
                                    <div>
                                        <p className="font-medium text-gray-900 mb-1">Profile Security</p>
                                        <p className="text-sm text-gray-600">
                                            Your profile information is visible only to journal editors and administrators.
                                            Your email will not be shared publicly.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="mt-6 bg-white rounded-xl border shadow-sm p-6">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center space-x-2">
                                <Calendar size={18} className="text-blue-600" />
                                <span>Recent Activity</span>
                            </h3>
                            <div className="space-y-4">
                                {userArticles.slice(0, 3).map((article) => (
                                    <div key={article.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                        <div>
                                            <p className="font-medium text-gray-900">{article.title}</p>
                                            <p className="text-sm text-gray-600">
                                                Status: <span className={`px-2 py-1 rounded-full text-xs ${article.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                                        article.status === 'UNDER_REVIEW' ? 'bg-blue-100 text-blue-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {article.status.replace('_', ' ')}
                                                </span>
                                            </p>
                                        </div>
                                        <span className="text-sm text-gray-500">
                                            {new Date(article.updatedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}