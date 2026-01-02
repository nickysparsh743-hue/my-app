"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Eye,
    Download,
    Clock,
    CheckCircle,
    XCircle,
    Edit,
    Trash2,
    FileText,
    PlusCircle,
    AlertCircle
} from "lucide-react";
import {
    getCurrentUser,
    getUserArticles,
    isAuthenticated
} from "@/lib/mock-data";

export default function MySubmissions() {
    const router = useRouter();
    const [submissions, setSubmissions] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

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

        // Load user's submissions
        setTimeout(() => {
            const userArticles = getUserArticles(currentUser.id);
            setSubmissions(userArticles);
            setLoading(false);
        }, 500);
    }, [router]);

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this submission? This action cannot be undone.")) {
            setSubmissions(prev => prev.filter(sub => sub.id !== id));
            alert("Submission deleted (mock action - would be permanent in database)");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'APPROVED': return 'bg-green-100 text-green-800';
            case 'UNDER_REVIEW': return 'bg-blue-100 text-blue-800';
            case 'REVISION_REQUESTED': return 'bg-amber-100 text-amber-800';
            case 'REJECTED': return 'bg-red-100 text-red-800';
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your submissions...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Submissions</h1>
                            <p className="text-gray-600">Track the status of your submitted manuscripts</p>
                        </div>
                        <Link
                            href="/add-submission"
                            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            <PlusCircle size={20} />
                            <span>Submit New Manuscript</span>
                        </Link>
                    </div>

                    {/* Welcome Message */}
                    <div className="bg-white rounded-xl border p-6 mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900 mb-1">Welcome back, {user?.name}!</h2>
                                <p className="text-gray-600">
                                    You have {submissions.length} submission{submissions.length !== 1 ? 's' : ''} in progress
                                </p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-600">
                                        {submissions.filter(s => s.status === 'UNDER_REVIEW').length}
                                    </div>
                                    <div className="text-sm text-gray-500">Under Review</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600">
                                        {submissions.filter(s => s.status === 'APPROVED').length}
                                    </div>
                                    <div className="text-sm text-gray-500">Approved</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submissions Table */}
                {submissions.length > 0 ? (
                    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-900">Your Manuscripts</h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-4 text-left text-sm font-medium text-gray-500">Title</th>
                                        <th className="p-4 text-left text-sm font-medium text-gray-500">Submitted</th>
                                        <th className="p-4 text-left text-sm font-medium text-gray-500">Status</th>
                                        <th className="p-4 text-left text-sm font-medium text-gray-500">Last Updated</th>
                                        <th className="p-4 text-left text-sm font-medium text-gray-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {submissions.map((submission) => (
                                        <tr key={submission.id} className="border-b hover:bg-gray-50">
                                            <td className="p-4">
                                                <div className="font-medium text-gray-900">{submission.title}</div>
                                                <div className="text-sm text-gray-500 truncate max-w-xs">
                                                    {submission.abstract.substring(0, 100)}...
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                {formatDate(submission.createdAt)}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                                                    {submission.status.replace('_', ' ')}
                                                </span>
                                                {submission.adminNotes && (
                                                    <div className="mt-1 text-xs text-gray-500 truncate max-w-xs">
                                                        {submission.adminNotes.substring(0, 60)}...
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                {formatDate(submission.updatedAt)}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => alert(`Viewing ${submission.title}`)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                                                        title="View Details"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => alert(`Downloading ${submission.fileName}`)}
                                                        className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                                        title="Download PDF"
                                                    >
                                                        <Download size={18} />
                                                    </button>
                                                    {submission.status === "REVISION_REQUESTED" && (
                                                        <button
                                                            onClick={() => alert(`Edit ${submission.title}`)}
                                                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"
                                                            title="Submit Revision"
                                                        >
                                                            <Edit size={18} />
                                                        </button>
                                                    )}
                                                    {submission.status === "PENDING" && (
                                                        <button
                                                            onClick={() => handleDelete(submission.id)}
                                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                                            title="Delete Submission"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
                        <p className="text-gray-600 mb-6">Submit your first manuscript to get started with the publication process</p>
                        <Link
                            href="/add-submission"
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            <PlusCircle size={20} />
                            <span>Submit Your First Manuscript</span>
                        </Link>
                    </div>
                )}

                {/* Status Legend */}
                <div className="mt-8 p-6 bg-white rounded-xl border">
                    <h3 className="font-bold text-gray-900 mb-4">Submission Status Guide</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div className="flex items-center space-x-2">
                            <span className="h-3 w-3 bg-yellow-500 rounded-full"></span>
                            <span className="text-sm text-gray-600">Pending - Awaiting initial review</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-3 w-3 bg-blue-500 rounded-full"></span>
                            <span className="text-sm text-gray-600">Under Review - With reviewers</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-3 w-3 bg-green-500 rounded-full"></span>
                            <span className="text-sm text-gray-600">Approved - Accepted for publication</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-3 w-3 bg-red-500 rounded-full"></span>
                            <span className="text-sm text-gray-600">Rejected - Not accepted</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="h-3 w-3 bg-amber-500 rounded-full"></span>
                            <span className="text-sm text-gray-600">Revision Required - Needs changes</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}