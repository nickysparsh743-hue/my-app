"use client";

import React, { useState } from "react";
import {
    FileText,
    Upload,
    EyeOff,
    CheckCircle,
    Clock,
    Users,
    Mail,
    ExternalLink,
    Download,
    AlertCircle,
    HelpCircle,
    Shield,
    ChevronRight,
    Copy,
    Zap,
    BookOpen,
    FileCheck,
    Lock,
    Globe,
    Calendar,
    Star,
    PenTool
} from "lucide-react";

export default function AuthorGuidelines() {
    const [copied, setCopied] = useState(false);

    const copyEmail = (email) => {
        navigator.clipboard.writeText(email);
        setCopied(email);
        setTimeout(() => setCopied(false), 2000);
    };

    const guidelines = [
        {
            step: "01",
            title: "Scope & Aims",
            icon: BookOpen,
            content: (
                <div className="prose prose-lg max-w-none">
                    <p className="text-lg text-slate-700">
                        The <span className="font-bold text-slate-900">Journal of Social Philosophy</span> publishes innovative research
                        at the intersection of philosophy, social theory, and practical ethics. We welcome submissions
                        exploring:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        {["Social ontology and collective intentionality", "Care ethics and relational autonomy", "Cosmopolitan democracy and global justice", "Digital ethics and AI governance", "Environmental justice and climate ethics", "Feminist philosophy and intersectionality"].map((topic) => (
                            <div key={topic} className="flex items-start space-x-3">
                                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-slate-600">{topic}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )
        },
        {
            step: "02",
            title: "Review Policy",
            icon: EyeOff,
            highlight: true,
            content: (
                <div className="space-y-6">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                        <div className="flex items-center space-x-3 mb-4">
                            <Shield className="text-blue-600" size={24} />
                            <h3 className="text-lg font-bold text-slate-900">Triple-Anonymous Review</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: "Author Anonymity", desc: "Reviewers see no author info" },
                                { title: "Reviewer Anonymity", desc: "Authors see no reviewer info" },
                                { title: "Editorial Blindness", desc: "Decisions made without author identity" },
                            ].map((item) => (
                                <div key={item.title} className="text-center">
                                    <div className="text-sm font-semibold text-blue-700 mb-1">{item.title}</div>
                                    <div className="text-xs text-slate-600">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                        <AlertCircle className="text-amber-600 mt-0.5" size={20} />
                        <div>
                            <p className="font-semibold text-amber-800 mb-1">Important Notice</p>
                            <p className="text-slate-700 text-sm">
                                Do not contact the Editor directly regarding submissions. Use{" "}
                                <span
                                    className="font-mono text-blue-600 cursor-pointer hover:text-blue-800"
                                    onClick={() => copyEmail("jsocphil@gmail.com")}
                                >
                                    jsocphil@gmail.com
                                </span>{" "}
                                for all inquiries.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            step: "03",
            title: "Manuscript Preparation",
            icon: FileText,
            content: (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ChecklistItem
                            title="Format Requirements"
                            icon={FileCheck}
                            items={[
                                "Microsoft Word (.doc/.docx) only",
                                "Maximum 10,000 words",
                                "12pt Times New Roman or similar",
                                "1.5 line spacing",
                                "2.5cm margins"
                            ]}
                        />
                        <ChecklistItem
                            title="Anonymization"
                            icon={Lock}
                            items={[
                                "Remove all author identifiers",
                                "Separate title page file",
                                "Blind acknowledgments section",
                                "Cite your own work as 'Author, [Year]'"
                            ]}
                            warning="Submissions with author information will be desk-rejected"
                        />
                    </div>

                    <div className="bg-gradient-to-r from-slate-50 to-white p-6 rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                <Download className="text-blue-600" size={20} />
                                <h3 className="font-bold text-slate-900">Download Templates</h3>
                            </div>
                            <Zap className="text-amber-500" size={20} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                                <div>
                                    <div className="font-semibold text-slate-900">Word Template</div>
                                    <div className="text-xs text-slate-500">.docx format</div>
                                </div>
                                <ChevronRight size={16} className="text-slate-400" />
                            </button>
                            <button className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                                <div>
                                    <div className="font-semibold text-slate-900">LaTeX Template</div>
                                    <div className="text-xs text-slate-500">.tex format</div>
                                </div>
                                <ChevronRight size={16} className="text-slate-400" />
                            </button>
                            <button className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                                <div>
                                    <div className="font-semibold text-slate-900">Style Guide</div>
                                    <div className="text-xs text-slate-500">PDF</div>
                                </div>
                                <ChevronRight size={16} className="text-slate-400" />
                            </button>
                        </div>
                    </div>
                </div>
            )
        },
        {
            step: "04",
            title: "Submission Process",
            icon: Upload,
            content: (
                <div>
                    <div className="relative">
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200" />

                        {[
                            { step: "Initial Check", time: "1-2 weeks", desc: "Editorial desk review for scope and formatting" },
                            { step: "Peer Review", time: "8-12 weeks", desc: "Minimum two independent reviews" },
                            { step: "Editor Decision", time: "2 weeks", desc: "Based on reviewer recommendations" },
                            { step: "Revision", time: "6-8 weeks", desc: "If invited, submit revised manuscript" },
                            { step: "Final Decision", time: "2-3 weeks", desc: "Final editorial decision" },
                            { step: "Production", time: "3-4 weeks", desc: "Copyediting and typesetting" },
                        ].map((stage, index) => (
                            <div key={stage.step} className="flex mb-8 last:mb-0">
                                <div className="relative z-10 flex-shrink-0">
                                    <div className={`h-16 w-16 rounded-xl border-2 flex items-center justify-center ${index === 0
                                            ? 'bg-gradient-to-br from-blue-500 to-blue-600 border-blue-600 text-white'
                                            : 'bg-white border-blue-200'
                                        }`}>
                                        <span className="text-sm font-bold">{index + 1}</span>
                                    </div>
                                </div>
                                <div className="ml-6 pt-1 flex-grow">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-slate-900">{stage.step}</h3>
                                        <span className="text-sm font-medium bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                                            {stage.time}
                                        </span>
                                    </div>
                                    <p className="text-slate-600 mt-2">{stage.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )
        },
        {
            step: "05",
            title: "Ethics & Integrity",
            icon: Shield,
            content: (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-gradient-to-br from-green-50 to-white rounded-xl border border-green-100">
                            <div className="flex items-center space-x-3 mb-4">
                                <CheckCircle className="text-green-600" size={24} />
                                <h3 className="font-bold text-slate-900">Required</h3>
                            </div>
                            <ul className="space-y-3">
                                {[
                                    "ORCID iD for all authors",
                                    "Funding disclosure statement",
                                    "Conflict of interest declaration",
                                    "Data availability statement",
                                    "Ethical approval (if applicable)",
                                ].map((item) => (
                                    <li key={item} className="flex items-start space-x-3">
                                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-red-50 to-white rounded-xl border border-red-100">
                            <div className="flex items-center space-x-3 mb-4">
                                <AlertCircle className="text-red-600" size={24} />
                                <h3 className="font-bold text-slate-900">Prohibited</h3>
                            </div>
                            <ul className="space-y-3">
                                {[
                                    "Simultaneous submission to other journals",
                                    "Plagiarism or text recycling",
                                    "Fabricated or falsified data",
                                    "Undisclosed conflicts of interest",
                                    "Guest/gift authorship",
                                ].map((item) => (
                                    <li key={item} className="flex items-start space-x-3">
                                        <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="p-6 bg-slate-900 text-white rounded-xl">
                        <div className="flex items-start space-x-4">
                            <PenTool size={24} className="text-blue-300 flex-shrink-0" />
                            <div>
                                <h3 className="font-bold text-lg mb-2">AI Tools Disclosure</h3>
                                <p className="text-blue-100/80">
                                    Use of AI writing tools (e.g., ChatGPT) must be disclosed in the methods section.
                                    Authors are responsible for ensuring accuracy and avoiding plagiarism.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    const metrics = [
        { label: "Acceptance Rate", value: "15%" },
        { label: "First Decision", value: "47 days" },
        { label: "Peer Review", value: "8-12 weeks" },
        { label: "Online First", value: "23 days" },
    ];

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans text-slate-900">

            {/* Modern Header */}
            <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="relative max-w-6xl mx-auto px-6 py-20">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <FileText size={16} className="text-blue-300" />
                            <span className="text-sm font-medium text-blue-200">INSTRUCTIONS FOR AUTHORS</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Author <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Guidelines</span>
                        </h1>

                        <p className="text-xl text-blue-100/80 mb-8 font-light max-w-2xl">
                            Everything you need to prepare and submit your manuscript to the Journal of Social Philosophy.
                            Follow our comprehensive guide for a smooth submission process.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://wiley.atyponrex.com/journal/JOSP"
                                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                            >
                                <Upload size={18} />
                                <span>Start Submission</span>
                                <ChevronRight size={16} />
                            </a>
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
                                <Download size={18} />
                                <span>Download All Templates</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-12">
                        {guidelines.map((section) => (
                            <section key={section.step} className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-6 mb-8">
                                    <div className={`relative flex-shrink-0 ${section.highlight ? 'ring-4 ring-blue-100' : ''
                                        }`}>
                                        <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${section.highlight
                                                ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                                                : 'bg-gradient-to-br from-slate-100 to-white border border-slate-200'
                                            }`}>
                                            <section.icon size={24} />
                                        </div>
                                        <div className="absolute -top-2 -right-2 bg-slate-900 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                                            {section.step}
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 mb-2">{section.title}</h2>
                                        <p className="text-slate-600">Follow these guidelines carefully for successful submission</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {section.content}
                                </div>
                            </section>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 space-y-6">

                            {/* Submission Portal */}
                            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100 p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <Globe className="text-blue-600" size={24} />
                                    <h3 className="font-bold text-slate-900">Submission Portal</h3>
                                </div>

                                <div className="mb-4">
                                    <p className="text-sm text-slate-600 mb-2">Access via Wiley Research Exchange:</p>
                                    <div className="bg-white p-4 rounded-lg border border-slate-200">
                                        <div className="flex items-center justify-between">
                                            <a
                                                href="https://wiley.atyponrex.com/journal/JOSP"
                                                className="font-mono text-blue-600 hover:text-blue-800 text-sm break-all"
                                            >
                                                wiley.atyponrex.com/journal/JOSP
                                            </a>
                                            <ExternalLink size={16} className="text-slate-400" />
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-md transition-all duration-300 flex items-center justify-center space-x-2">
                                    <Upload size={18} />
                                    <span>Go to Portal</span>
                                </button>
                            </div>

                            {/* Key Metrics */}
                            <div className="bg-white rounded-2xl border border-slate-200 p-6">
                                <div className="flex items-center space-x-3 mb-6">
                                    <Star className="text-blue-600" size={24} />
                                    <h3 className="font-bold text-slate-900">Key Metrics</h3>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {metrics.map((metric) => (
                                        <div key={metric.label} className="text-center p-4 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors">
                                            <div className="text-2xl font-bold text-slate-900 mb-1">{metric.value}</div>
                                            <div className="text-xs text-slate-600">{metric.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-slate-100">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-600">Average time to decision:</span>
                                        <span className="font-bold text-slate-900">12-16 weeks</span>
                                    </div>
                                </div>
                            </div>

                            {/* Support Contacts */}
                            <div className="bg-white rounded-2xl border border-slate-200 p-6">
                                <div className="flex items-center space-x-3 mb-6">
                                    <HelpCircle className="text-blue-600" size={24} />
                                    <h3 className="font-bold text-slate-900">Need Help?</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-4 bg-gradient-to-r from-slate-50 to-white rounded-lg border border-slate-100">
                                        <div className="flex items-start space-x-3">
                                            <Mail size={20} className="text-slate-400 mt-0.5" />
                                            <div>
                                                <p className="font-semibold text-slate-900 mb-1">Technical Support</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-slate-600">For portal issues</span>
                                                    <button
                                                        onClick={() => copyEmail("submissionhelp@wiley.com")}
                                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
                                                    >
                                                        <span>submissionhelp@wiley.com</span>
                                                        <Copy size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-gradient-to-r from-slate-50 to-white rounded-lg border border-slate-100">
                                        <div className="flex items-start space-x-3">
                                            <Users size={20} className="text-slate-400 mt-0.5" />
                                            <div>
                                                <p className="font-semibold text-slate-900 mb-1">Editorial Office</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-slate-600">For policy questions</span>
                                                    <button
                                                        onClick={() => copyEmail("jsocphil@gmail.com")}
                                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
                                                    >
                                                        <span>jsocphil@gmail.com</span>
                                                        <Copy size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {copied && (
                                    <div className="mt-4 p-3 bg-green-100 text-green-800 text-sm rounded-lg animate-in fade-in">
                                        <div className="flex items-center space-x-2">
                                            <CheckCircle size={16} />
                                            <span>Email copied to clipboard!</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Important Notice */}
                            <div className="p-6 bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-2xl">
                                <div className="flex items-center space-x-3 mb-4">
                                    <AlertCircle className="text-amber-300" size={24} />
                                    <h3 className="font-bold">Important Notice</h3>
                                </div>
                                <p className="text-blue-100/80 text-sm leading-relaxed">
                                    Discovery that a manuscript is under simultaneous consideration elsewhere will result in
                                    <span className="font-bold text-white"> immediate rejection</span>. All submissions are screened for originality.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-16 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to Submit?</h2>
                        <p className="text-slate-600 mb-8">
                            Ensure you&apos;ve followed all guidelines before submitting. Double-check anonymization and formatting.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="https://wiley.atyponrex.com/journal/JOSP"
                                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
                            >
                                <Upload size={20} />
                                <span>Start Your Submission</span>
                            </a>
                            <button className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-blue-300 hover:text-blue-700 hover:shadow-lg transition-all duration-300">
                                <FileText size={20} />
                                <span>View Sample Paper</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4">Commitment to Quality</h3>
                            <p className="text-slate-300 text-sm">
                                We maintain the highest standards of peer review and scholarly integrity.
                                COPE member since 2005.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Open Access Options</h3>
                            <p className="text-slate-300 text-sm">
                                Authors can choose open access publication. APC waivers available for developing countries.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Last Updated</h3>
                            <p className="text-slate-300 text-sm">
                                June 2024 • Next review: January 2025
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                        <p className="text-slate-400 text-sm">
                            © {new Date().getFullYear()} Journal of Social Philosophy •
                            <a href="#" className="mx-2 hover:text-white transition-colors">Privacy Policy</a> •
                            <a href="#" className="mx-2 hover:text-white transition-colors">Ethics Policy</a>
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}

function ChecklistItem({ title, icon: Icon, items, warning }) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:border-blue-300 transition-colors">
            <div className="flex items-center space-x-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                    <Icon className="text-blue-600" size={20} />
                </div>
                <h3 className="font-bold text-slate-900">{title}</h3>
            </div>

            <ul className="space-y-2">
                {items.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700 text-sm">{item}</span>
                    </li>
                ))}
            </ul>

            {warning && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-amber-800 text-sm">{warning}</p>
                </div>
            )}
        </div>
    );
}