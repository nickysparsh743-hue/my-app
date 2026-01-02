"use client";

import React, { useState } from "react";
import { Eye, Download, Clock, CheckCircle, XCircle, Edit, Trash2 } from "lucide-react";

export default function MySubmissions() {
    const [submissions, setSubmissions] = useState([
        { id: 1, title: "Ethics of AI Governance", submitted: "2024-01-15", status: "Under Review", reviewers: 2, decision: "-" },
        { id: 2, title: "Social Justice Framework", submitted: "2024-01-10", status: "Revision Required", reviewers: 3, decision: "Minor Revisions" },
        { id: 3, title: "Digital Ethics Analysis", submitted: "2023-12-28", status: "Accepted", reviewers: 2, decision: "Accept" },
        { id: 4, title: "Care Ethics Paper", submitted: "2023-12-20", status: "Rejected", reviewers: 3, decision: "Reject" },
        { id: 5, title: "Democratic Theory", submitted: "2023-12-15", status: "Submitted", reviewers: 0, decision: "-" },
    ]);

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this submission?")) {
            setSubmissions(submissions.filter(sub => sub.id !== id));
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Accepted': return 'bg-green-100 text-green-800';
            case 'Under Review': return 'bg-blue-100 text-blue-800';
            case 'Revision Required': return 'bg-amber-100 text-amber-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Submissions</h1>
                    <p className="text-gray-600">Track the status of your submitted manuscripts</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Total Submissions</p>
                                <p className="text-2xl font-bold text-gray-900">5</p>
                            </div>
                            <FileText className="text-blue-500" size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Under Review</p>
                                <p className="text-2xl font-bold text-blue-600">2</p>
                            </div>
                            <Clock className="text-blue-500" size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Accepted</p>
                                <p className="text-2xl font-bold text-green-600">1</p>
                            </div>
                            <CheckCircle className="text-green-500" size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Revisions</p>
                                <p className="text-2xl font-bold text-amber-600">1</p>
                            </div>
                            <Edit className="text-amber-500" size={24} />
                        </div>
                    </div>
                </div>

                {/* Submissions Table */}
                <div className="bg-white rounded-xl border shadow-sm">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-bold text-gray-900">Your Manuscripts</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">ID</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Title</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Submitted</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Reviewers</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Status</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Decision</th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {submissions.map((submission) => (
                                    <tr key={submission.id} className="border-b hover:bg-gray-50">
                                        <td className="p-4 font-medium">#{submission.id}</td>
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{submission.title}</div>
                                        </td>
                                        <td className="p-4">{submission.submitted}</td>
                                        <td className="p-4">{submission.reviewers}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                                                {submission.status}
                                            </span>
                                        </td>
                                        <td className="p-4">{submission.decision}</td>
                                        <td className="p-4">
                                            <div className="flex space-x-2">
                                                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                                                    <Eye size={18} />
                                                </button>
                                                <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                                                    <Download size={18} />
                                                </button>
                                                {submission.status === "Revision Required" && (
                                                    <button className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg">
                                                        <Edit size={18} />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(submission.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Empty State */}
                {submissions.length === 0 && (
                    <div className="text-center py-12">
                        <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
                        <p className="text-gray-600 mb-6">Submit your first manuscript to get started</p>
                        <a
                            href="/add-submission"
                            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Submit Manuscript
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}

import { FileText } from "lucide-react";