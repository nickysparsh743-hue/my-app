"use client";


import React, { useState } from "react";
import {
    TrendingUp,
    Target,
    Clock,
    Users,
    Globe,
    Download,
    BarChart3,
    Award,
    Sparkles,
    ChevronRight,
    ExternalLink,
    Shield,
    CheckCircle,
    TrendingDown,
    Calendar,
    PieChart,
    LineChart
} from "lucide-react";

export default function JournalMetrics() {
    const [selectedYear, setSelectedYear] = React.useState("2024");

    const years = ["2020", "2021", "2022", "2023", "2024"];

    const metrics = {
        citation: {
            title: "Citation Impact",
            data: {
                "CiteScore": { value: 3.3, change: "+0.4", trend: "up" },
                "Impact Factor": { value: 1.2, change: "+0.1", trend: "up" },
                "SJR": { value: 0.89, change: "+0.15", trend: "up" },
                "SNIP": { value: 1.05, change: "+0.08", trend: "up" },
            }
        },
        reach: {
            title: "Reach & Engagement",
            data: {
                "Total Citations": { value: "2,841", change: "+12%", trend: "up" },
                "Article Downloads": { value: "130K", change: "+18%", trend: "up" },
                "Altmetric Score": { value: "45.2", change: "+5.3", trend: "up" },
                "Social Mentions": { value: "1,240", change: "+32%", trend: "up" },
            }
        },
        speed: {
            title: "Editorial Speed",
            data: {
                "First Decision": { value: "47 days", change: "-5 days", trend: "down" },
                "Acceptance": { value: "382 days", change: "-12 days", trend: "down" },
                "Publication": { value: "23 days", change: "-3 days", trend: "down" },
                "Revision Time": { value: "68 days", change: "-8 days", trend: "down" },
            }
        },
        quality: {
            title: "Quality Metrics",
            data: {
                "Acceptance Rate": { value: "15%", change: "-2%", trend: "down" },
                "External Reviewers": { value: "87%", change: "+4%", trend: "up" },
                "Author Satisfaction": { value: "4.2/5", change: "+0.3", trend: "up" },
                "Data Availability": { value: "92%", change: "+15%", trend: "up" },
            }
        }
    };

    const historicalData = [
        { year: "2020", if: 0.8, citescore: 2.1, downloads: "85K" },
        { year: "2021", if: 0.9, citescore: 2.4, downloads: "98K" },
        { year: "2022", if: 1.0, citescore: 2.7, downloads: "112K" },
        { year: "2023", if: 1.1, citescore: 2.9, downloads: "125K" },
        { year: "2024", if: 1.2, citescore: 3.3, downloads: "130K" },
    ];

    const benchmarks = [
        { journal: "J. Social Philosophy", impactFactor: 1.2, citescore: 3.3 },
        { journal: "Philosophy & Society", impactFactor: 1.1, citescore: 2.9 },
        { journal: "Social Theory", impactFactor: 1.4, citescore: 3.1 },
        { journal: "Ethics & Society", impactFactor: 1.3, citescore: 3.0 },
    ];

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans text-slate-900">

            {/* Modern Header */}
            <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="relative max-w-6xl mx-auto px-6 py-20">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <Shield size={16} className="text-blue-300" />
                            <span className="text-sm font-medium text-blue-200">DORA SIGNATORY</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Journal <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Metrics</span> & Insights
                        </h1>

                        <p className="text-xl text-blue-100/80 mb-8 font-light max-w-2xl">
                            Transparent, comprehensive metrics showcasing the impact and reach of the Journal of Social Philosophy.
                            Committed to responsible research assessment.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
                                <Download size={18} />
                                <span>Download Full Report</span>
                            </button>
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
                                <ExternalLink size={18} />
                                <span>Learn About DORA</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Year Selector */}
            <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Calendar size={20} className="text-slate-400" />
                            <span className="text-sm font-medium text-slate-600">Metrics Year:</span>
                        </div>
                        <div className="flex space-x-2">
                            {years.map((year) => (
                                <button
                                    key={year}
                                    onClick={() => setSelectedYear(year)}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${selectedYear === year
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "text-slate-600 hover:bg-slate-100"
                                        }`}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12">

                {/* Main Metrics Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {Object.entries(metrics).map(([key, { title, data }]) => (
                        <MetricCard key={key} title={title} data={data} />
                    ))}
                </div>

                {/* Historical Trends */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-1 bg-gradient-to-b from-blue-500 to-cyan-300 rounded-full" />
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">Historical Trends</h2>
                                <p className="text-slate-600">Growth trajectory over the past 5 years</p>
                            </div>
                        </div>
                        <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium">
                            <LineChart size={18} />
                            <span>View Detailed Analytics</span>
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {historicalData.map((yearData) => (
                                <div key={yearData.year} className={`p-6 rounded-xl transition-all duration-300 ${selectedYear === yearData.year
                                        ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200'
                                        : 'bg-slate-50 hover:bg-slate-100'
                                    }`}>
                                    <div className="text-center">
                                        <div className="text-sm font-semibold text-slate-500 mb-4">{yearData.year}</div>
                                        <div className="space-y-4">
                                            <div>
                                                <div className="text-2xl font-bold text-slate-900">{yearData.if}</div>
                                                <div className="text-xs text-slate-500">Impact Factor</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold text-slate-900">{yearData.citescore}</div>
                                                <div className="text-xs text-slate-500">CiteScore</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Trend Visualization */}
                        <div className="mt-8 pt-8 border-t border-slate-100">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-900">Downloads Growth</h3>
                                <span className="text-sm text-green-600 font-medium">
                                    <TrendingUp size={16} className="inline mr-1" />
                                    +52.9% since 2020
                                </span>
                            </div>
                            <div className="relative h-32">
                                {historicalData.map((data, index) => (
                                    <div
                                        key={data.year}
                                        className="absolute bottom-0 flex flex-col items-center"
                                        style={{
                                            left: `${(index / (historicalData.length - 1)) * 100}%`,
                                            transform: 'translateX(-50%)',
                                        }}
                                    >
                                        <div
                                            className="w-8 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-pointer"
                                            style={{
                                                height: `${(parseInt(data.downloads) / 130000) * 100}%`,
                                                minHeight: '20px',
                                            }}
                                            title={`${data.downloads} downloads in ${data.year}`}
                                        />
                                        <div className="mt-2 text-xs font-medium text-slate-600">{data.year}</div>
                                    </div>
                                ))}
                                <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-200" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Peer Comparison */}
                <div className="mb-12">
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                        <div className="p-8 border-b border-slate-100">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <Award className="text-blue-500" size={24} />
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">Peer Comparison</h2>
                                        <p className="text-slate-600">How we compare to leading journals in social philosophy</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 text-sm">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                                        Top Quartile
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-slate-50">
                                        <th className="text-left p-6 font-semibold text-slate-700">Journal</th>
                                        <th className="text-left p-6 font-semibold text-slate-700">Impact Factor</th>
                                        <th className="text-left p-6 font-semibold text-slate-700">CiteScore</th>
                                        <th className="text-left p-6 font-semibold text-slate-700">SJR</th>
                                        <th className="text-left p-6 font-semibold text-slate-700">Rank</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {benchmarks.map((journal, index) => (
                                        <tr
                                            key={journal.journal}
                                            className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${journal.journal === "J. Social Philosophy" ? "bg-blue-50/50" : ""
                                                }`}
                                        >
                                            <td className="p-6">
                                                <div className="flex items-center space-x-3">
                                                    {journal.journal === "J. Social Philosophy" && (
                                                        <Sparkles size={16} className="text-blue-500" />
                                                    )}
                                                    <span className={`font-medium ${journal.journal === "J. Social Philosophy"
                                                            ? "text-blue-700 font-bold"
                                                            : "text-slate-900"
                                                        }`}>
                                                        {journal.journal}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex items-center space-x-2">
                                                    <span className="font-bold text-slate-900">{journal.impactFactor}</span>
                                                    {journal.impactFactor > 1.2 && (
                                                        <TrendingUp size={14} className="text-red-500" />
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className="font-bold text-slate-900">{journal.citescore}</span>
                                            </td>
                                            <td className="p-6">
                                                <div className="w-32 bg-slate-200 rounded-full h-2">
                                                    <div
                                                        className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full"
                                                        style={{ width: `${(journal.citescore / 4) * 100}%` }}
                                                    />
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                                                    Q{index + 1}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Additional Insights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl border border-blue-100">
                        <div className="flex items-center space-x-3 mb-4">
                            <Users className="text-blue-600" size={24} />
                            <h3 className="font-bold text-slate-900">Reader Demographics</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-600">North America</span>
                                <span className="font-semibold text-slate-900">42%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-600">Europe</span>
                                <span className="font-semibold text-slate-900">31%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-600">Asia Pacific</span>
                                <span className="font-semibold text-slate-900">18%</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-cyan-50 to-white p-6 rounded-2xl border border-cyan-100">
                        <div className="flex items-center space-x-3 mb-4">
                            <Globe className="text-cyan-600" size={24} />
                            <h3 className="font-bold text-slate-900">Global Reach</h3>
                        </div>
                        <div className="text-center py-4">
                            <div className="text-3xl font-bold text-slate-900 mb-2">64</div>
                            <div className="text-sm text-slate-600">Countries with readers</div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-center space-x-3 mb-4">
                            <Target className="text-slate-600" size={24} />
                            <h3 className="font-bold text-slate-900">Quality Standards</h3>
                        </div>
                        <ul className="space-y-2">
                            <li className="flex items-center text-sm text-slate-600">
                                <CheckCircle size={16} className="text-green-500 mr-2" />
                                Double-blind peer review
                            </li>
                            <li className="flex items-center text-sm text-slate-600">
                                <CheckCircle size={16} className="text-green-500 mr-2" />
                                Open data encouraged
                            </li>
                            <li className="flex items-center text-sm text-slate-600">
                                <CheckCircle size={16} className="text-green-500 mr-2" />
                                COPE member
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Data Sources & Methodology */}
                <div className="bg-white rounded-2xl border border-slate-200 p-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <Shield className="text-slate-600" size={24} />
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Transparency & Methodology</h2>
                            <p className="text-slate-600">Our commitment to responsible metrics</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-semibold text-slate-900 mb-4">Data Sources</h3>
                            <ul className="space-y-3">
                                <li className="flex items-center justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-600">Clarivate Analytics</span>
                                    <span className="text-sm font-medium text-blue-600">Impact Factor</span>
                                </li>
                                <li className="flex items-center justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-600">Elsevier Scopus</span>
                                    <span className="text-sm font-medium text-blue-600">CiteScore</span>
                                </li>
                                <li className="flex items-center justify-between py-2 border-b border-slate-100">
                                    <span className="text-slate-600">Wiley Stats</span>
                                    <span className="text-sm font-medium text-blue-600">Usage Data</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-900 mb-4">DORA Principles</h3>
                            <p className="text-slate-600 text-sm mb-4">
                                As signatories of the Declaration on Research Assessment, we:
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center space-x-2 text-sm text-slate-600">
                                    <div className="h-2 w-2 bg-blue-500 rounded-full" />
                                    <span>Use qualitative assessment alongside metrics</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-slate-600">
                                    <div className="h-2 w-2 bg-blue-500 rounded-full" />
                                    <span>Consider research outputs beyond journal articles</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm text-slate-600">
                                    <div className="h-2 w-2 bg-blue-500 rounded-full" />
                                    <span>Avoid inappropriate use of journal metrics</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4">About These Metrics</h3>
                            <p className="text-slate-300 text-sm">
                                These metrics provide insight into the journal&apos;s performance but should not be used
                                as a sole measure of research quality.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Last Updated</h3>
                            <p className="text-slate-300 text-sm">
                                June 2024 • Next update scheduled for January 2025
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Contact</h3>
                            <p className="text-slate-300 text-sm">
                                For questions about our metrics:
                                <a href="mailto:metrics@jspjournal.org" className="text-blue-300 hover:text-blue-200 ml-1">
                                    metrics@jspjournal.org
                                </a>
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                        <p className="text-slate-400 text-sm">
                            © {new Date().getFullYear()} Journal of Social Philosophy • Data from Clarivate, Scopus, and internal analytics
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}

function MetricCard({ title, data }) {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <BarChart3 size={20} className="text-slate-400" />
            </div>

            <div className="space-y-4">
                {Object.entries(data).map(([key, { value, change, trend }]) => (
                    <div key={key} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center space-x-3">
                            <div className={`h-2 w-2 rounded-full ${trend === 'up' ? 'bg-green-500' : 'bg-blue-500'
                                }`} />
                            <span className="text-sm font-medium text-slate-700">{key}</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="text-lg font-bold text-slate-900">{value}</span>
                            <span className={`text-sm font-semibold px-2 py-1 rounded-full ${trend === 'up'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-blue-100 text-blue-700'
                                }`}>
                                {trend === 'up' ? (
                                    <TrendingUp size={12} className="inline mr-1" />
                                ) : (
                                    <TrendingDown size={12} className="inline mr-1" />
                                )}
                                {change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}