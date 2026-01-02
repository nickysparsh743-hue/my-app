"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Upload,
    FileText,
    X,
    Check,
    AlertCircle,
    FileCheck,
    Sparkles
} from "lucide-react";
import {
    getCurrentUser,
    isAuthenticated,
    createArticle
} from "@/lib/mock-data";

export default function AddSubmission() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [abstract, setAbstract] = useState("");
    const [keywords, setKeywords] = useState("");
    const [file, setFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            // Check file type
            if (selectedFile.type !== "application/pdf") {
                setError("Only PDF files are accepted. Please select a PDF file.");
                return;
            }

            // Check file size (10MB max)
            if (selectedFile.size > 10 * 1024 * 1024) {
                setError("File size must be less than 10MB. Your file is too large.");
                return;
            }

            setFile(selectedFile);
            setError("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Check authentication
        if (!isAuthenticated()) {
            alert("Please login to submit a manuscript");
            router.push('/accounts/login');
            return;
        }

        // Validation
        if (!title.trim()) {
            setError("Please enter a title for your manuscript");
            return;
        }

        if (!abstract.trim()) {
            setError("Please provide an abstract");
            return;
        }

        if (!keywords.trim()) {
            setError("Please add at least one keyword");
            return;
        }

        if (!file) {
            setError("Please upload a PDF file");
            return;
        }

        setIsSubmitting(true);

        // Mock submission process
        setTimeout(() => {
            const user = getCurrentUser();

            // Create mock article
            const newArticle = createArticle({
                title,
                abstract,
                keywords: keywords.split(',').map(k => k.trim()).filter(k => k),
                authorId: user.id,
                author: user,
                fileUrl: URL.createObjectURL(file),
                fileName: file.name,
                fileSize: file.size
            });

            console.log("Mock submission created:", newArticle);

            alert("Submission uploaded successfully! Your manuscript is now under review.");
            router.push('/my-submissions');
            setIsSubmitting(false);
        }, 2000);
    };

    const removeFile = () => {
        setFile(null);
        setError("");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Submit New Manuscript</h1>
                    <p className="text-gray-600">Upload your research paper in PDF format for peer review</p>
                </div>

                <div className="bg-white rounded-xl border shadow-sm p-6 md:p-8">

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                            <div className="flex items-center space-x-3">
                                <AlertCircle className="text-red-500" size={20} />
                                <span className="text-red-700">{error}</span>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Manuscript Title *
                            </label>
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter the title of your manuscript"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <p className="text-sm text-gray-500 mt-1">Be concise and descriptive</p>
                        </div>

                        {/* Abstract */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Abstract *
                            </label>
                            <textarea
                                required
                                value={abstract}
                                onChange={(e) => setAbstract(e.target.value)}
                                placeholder="Provide a brief abstract of your manuscript (200-300 words recommended)"
                                rows="4"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <p className="text-sm text-gray-500 mt-1">
                                {abstract.length} characters (300-500 recommended)
                            </p>
                        </div>

                        {/* Keywords */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Keywords *
                            </label>
                            <input
                                type="text"
                                required
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                placeholder="Enter 3-5 keywords separated by commas (e.g., social philosophy, ethics, justice)"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <p className="text-sm text-gray-500 mt-1">Example: ethics, social justice, political philosophy</p>
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Manuscript File (PDF only) *
                            </label>

                            {!file ? (
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                                    <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="file-upload"
                                    />
                                    <label
                                        htmlFor="file-upload"
                                        className="cursor-pointer inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                    >
                                        Select PDF File
                                    </label>
                                    <p className="text-sm text-gray-500 mt-4">
                                        Only PDF files are accepted. Max file size: 10MB
                                    </p>
                                </div>
                            ) : (
                                <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <FileText className="text-green-600" size={24} />
                                            <div>
                                                <p className="font-medium text-gray-900">{file.name}</p>
                                                <p className="text-sm text-gray-500">
                                                    {(file.size / 1024 / 1024).toFixed(2)} MB • PDF Document
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Check className="text-green-600" size={20} />
                                            <button
                                                type="button"
                                                onClick={removeFile}
                                                className="p-2 text-gray-400 hover:text-red-600"
                                                title="Remove file"
                                            >
                                                <X size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Anonymization Check */}
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-start space-x-3">
                                <FileCheck className="text-blue-600 mt-0.5" size={20} />
                                <div>
                                    <p className="font-medium text-gray-900 mb-1">Anonymization Check</p>
                                    <p className="text-sm text-gray-600">
                                        Please ensure your manuscript is anonymized for peer review. Remove all author names,
                                        affiliations, and identifying information from the document.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6 border-t">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-4 rounded-lg font-semibold text-white transition-all ${isSubmitting
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Uploading Submission...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center space-x-2">
                                        <Upload size={20} />
                                        <span>Submit Manuscript for Review</span>
                                    </div>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Quick Tips */}
                    <div className="mt-8 p-6 bg-gray-50 rounded-lg border">
                        <div className="flex items-center space-x-2 mb-3">
                            <Sparkles className="text-blue-600" size={20} />
                            <h3 className="font-bold text-gray-900">Quick Submission Tips:</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li className="flex items-start space-x-2">
                                <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                                <span>Ensure your PDF is properly formatted with clear headings</span>
                            </li>
                            <li className="flex items-start space-x-2">
                                <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                                <span>Remove all author identifiers for anonymous peer review</span>
                            </li>
                            <li className="flex items-start space-x-2">
                                <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                                <span>Include proper citations and references</span>
                            </li>
                            <li className="flex items-start space-x-2">
                                <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                                <span>Check that your abstract clearly states the paper&apos;s contribution</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Navigation */}
                <div className="mt-6 flex justify-between">
                    <Link
                        href="/my-submissions"
                        className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                        ← Back to My Submissions
                    </Link>
                    <Link
                        href="/author/author-guidelines"
                        className="text-gray-600 hover:text-gray-800"
                    >
                        View Author Guidelines →
                    </Link>
                </div>
            </div>
        </div>
    );
}