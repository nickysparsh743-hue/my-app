"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    CheckCircle,
    XCircle,
    Eye,
    Clock,
    Users,
    FileText,
    Filter,
    Download,
    Mail,
    RefreshCw,
    AlertCircle
} from "lucide-react";
import {
    getAllArticles,
    getDashboardStats,
    updateArticleStatus,
    getCurrentUser
} from "@/lib/mock-data";

export default function AdminDashboard() {
    const router = useRouter();
    const [submissions, setSubmissions] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check authentication and admin role
        const currentUser = getCurrentUser();

        if (!currentUser) {
            router.push('/accounts/login');
            return;
        }

        if (currentUser.role !== 'ADMIN') {
            alert('Access denied. Admin privileges required.');
            router.push('/my-submissions');
            return;
        }

        setUser(currentUser);
        loadData();
    }, [router]);

    const loadData = () => {
        setLoading(true);
        // Simulate API delay
        setTimeout(() => {
            setSubmissions(getAllArticles());
            setStats(getDashboardStats());
            setLoading(false);
        }, 500);
    };

    const handleStatusUpdate = (articleId, status) => {
        const updated = updateArticleStatus(
            articleId,
            status,
            user?.id,
            `Status updated to ${status}`
        );

        if (updated) {
            setSubmissions(prev =>
                prev.map(article =>
                    article.id === articleId ? updated : article
                )
            );
            alert(`Article status updated to ${status}`);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            'PENDING': 'bg-yellow-100 text-yellow-800',
            'UNDER_REVIEW': 'bg-blue-100 text-blue-800',
            'APPROVED': 'bg-green-100 text-green-800',
            'REJECTED': 'bg-red-100 text-red-800',
            'REVISION_REQUESTED': 'bg-purple-100 text-purple-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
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
                    <RefreshCw className="animate-spin mx-auto mb-4 text-blue-600" size={32} />
                    <p className="text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-600">Manage journal submissions and reviews</p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {user?.name}
                        </span>
                        <button
                            onClick={loadData}
                            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            <RefreshCw size={18} />
                            <span className="hidden md:inline">Refresh</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                <div className="bg-white p-4 md:p-6 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Articles</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalArticles || 0}</p>
                        </div>
                        <FileText className="text-blue-500" size={24} />
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Pending</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.pendingArticles || 0}</p>
                        </div>
                        <Clock className="text-yellow-500" size={24} />
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Under Review</p>
                            <p className="text-2xl font-bold text-blue-600">{stats.underReviewArticles || 0}</p>
                        </div>
                        <Eye className="text-blue-500" size={24} />
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Approved</p>
                            <p className="text-2xl font-bold text-green-600">{stats.approvedArticles || 0}</p>
                        </div>
                        <CheckCircle className="text-green-500" size={24} />
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Rejected</p>
                            <p className="text-2xl font-bold text-red-600">{stats.rejectedArticles || 0}</p>
                        </div>
                        <XCircle className="text-red-500" size={24} />
                    </div>
                </div>
            </div>

            {/* Submissions Table */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h2 className="text-xl font-bold text-gray-900">Article Submissions</h2>
                        <div className="flex space-x-2">
                            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                                <Filter size={18} />
                                <span>Filter</span>
                            </button>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                                <Download size={18} />
                                <span className="hidden md:inline">Export</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left text-sm font-medium text-gray-500">Title</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-500">Author</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-500">Submitted</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-500">Status</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {submissions.map((article) => (
                                <tr key={article.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-900">{article.title}</div>
                                        <div className="text-sm text-gray-500 truncate max-w-xs">
                                            {article.abstract.substring(0, 80)}...
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="font-medium">{article.author?.name}</div>
                                        <div className="text-sm text-gray-500">{article.author?.institution}</div>
                                    </td>
                                    <td className="p-4">
                                        {formatDate(article.createdAt)}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(article.status)}`}>
                                            {article.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => setSelectedSubmission(article)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                                                title="View Details"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            {article.status !== 'APPROVED' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(article.id, 'APPROVED')}
                                                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                                                    title="Approve"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                            {article.status !== 'REJECTED' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(article.id, 'REJECTED')}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                                    title="Reject"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            )}
                                            <button
                                                className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                                title="Contact Author"
                                            >
                                                <Mail size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* View Submission Modal */}
            {selectedSubmission && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold">Article Details</h3>
                                <button
                                    onClick={() => setSelectedSubmission(null)}
                                    className="text-gray-500 hover:text-gray-700 p-2"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                        <div className="p-6">
                            <h4 className="text-lg font-bold mb-2">{selectedSubmission.title}</h4>
                            <p className="text-gray-600 mb-6">{selectedSubmission.abstract}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Author</p>
                                    <p className="font-medium">{selectedSubmission.author?.name}</p>
                                    <p className="text-sm text-gray-600">{selectedSubmission.author?.institution}</p>
                                    <p className="text-sm text-gray-600">{selectedSubmission.author?.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Submission Details</p>
                                    <p className="font-medium">Submitted: {formatDate(selectedSubmission.createdAt)}</p>
                                    <p className="font-medium">Status:
                                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getStatusColor(selectedSubmission.status)}`}>
                                            {selectedSubmission.status.replace('_', ' ')}
                                        </span>
                                    </p>
                                    <p className="text-sm text-gray-600">File: {selectedSubmission.fileName}</p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="text-sm text-gray-500 mb-2">Keywords</p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedSubmission.keywords?.map((keyword, index) => (
                                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                            {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {selectedSubmission.adminNotes && (
                                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <AlertCircle className="text-yellow-600" size={18} />
                                        <p className="font-medium text-gray-900">Admin Notes</p>
                                    </div>
                                    <p className="text-gray-700">{selectedSubmission.adminNotes}</p>
                                </div>
                            )}
                        </div>
                        <div className="p-6 border-t">
                            <div className="flex flex-wrap gap-3">
                                <button
                                    onClick={() => handleStatusUpdate(selectedSubmission.id, 'APPROVED')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Approve Article
                                </button>
                                <button
                                    onClick={() => handleStatusUpdate(selectedSubmission.id, 'REJECTED')}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                >
                                    Reject Article
                                </button>
                                <button
                                    onClick={() => handleStatusUpdate(selectedSubmission.id, 'UNDER_REVIEW')}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Send for Review
                                </button>
                                <button
                                    onClick={() => setSelectedSubmission(null)}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}