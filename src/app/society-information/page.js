"use client";

import React, { useState } from "react";
import {
    Users,
    Calendar,
    Award,
    BookOpen,
    Mail,
    Globe,
    Heart,
    ChevronRight,
    ExternalLink,
    Shield,
    TrendingUp,
    Target,
    Star,
    Users2,
    GraduationCap,
    Trophy,
    MapPin,
    MessageSquare,
    FileText,
    CheckCircle,
    Building,
    Sparkles
} from "lucide-react";

export default function SocietyInformation() {
    const [activeTab, setActiveTab] = useState("overview");

    const membershipTiers = [
        {
            name: "Student",
            price: "$25",
            period: "/year",
            color: "from-blue-400 to-cyan-400",
            features: [
                "Digital journal access",
                "Student newsletter",
                "Conference discounts",
                "Early career network"
            ],
            popular: false
        },
        {
            name: "Regular",
            price: "$75",
            period: "/year",
            color: "from-indigo-500 to-blue-500",
            features: [
                "Full journal subscription",
                "Print & digital access",
                "Voting rights",
                "Book series volume",
                "Conference registration"
            ],
            popular: true
        },
        {
            name: "Lifetime",
            price: "$1,000",
            period: "once",
            color: "from-slate-800 to-slate-900",
            features: [
                "All regular benefits",
                "Lifetime membership",
                "Special recognition",
                "VIP conference access",
                "Founders' network"
            ],
            popular: false
        }
    ];

    const events = [
        {
            date: "Jul 15-18, 2024",
            title: "Annual NASSP Conference",
            location: "University of Toronto",
            status: "Upcoming",
            type: "conference"
        },
        {
            date: "Oct 24-26, 2024",
            title: "Social Philosophy Symposium",
            location: "Online",
            status: "Registration Open",
            type: "symposium"
        },
        {
            date: "Jan 5-8, 2025",
            title: "Joint APA Session",
            location: "New York, NY",
            status: "Call for Papers",
            type: "collaboration"
        }
    ];

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans text-slate-900">

            {/* Modern Hero Section */}
            <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="relative max-w-6xl mx-auto px-6 py-24">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
                            <Users size={16} className="text-blue-300" />
                            <span className="text-sm font-medium text-blue-200">LEARNED SOCIETY</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            North American Society for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                                Social Philosophy
                            </span>
                        </h1>

                        <p className="text-xl text-blue-100/80 mb-8 font-light max-w-2xl mx-auto">
                            Facilitating global dialogue and advancing scholarship in social philosophy
                            since <span className="text-white font-semibold">1984</span>.
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center mt-10">
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
                                <Heart size={18} />
                                <span>Become a Member</span>
                            </button>
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
                                <Calendar size={18} />
                                <span>View Events</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stats Bar */}
            <div className="bg-white border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8">
                        {[
                            { value: "40+", label: "Years of Excellence", icon: Calendar },
                            { value: "2,500+", label: "Members Worldwide", icon: Users2 },
                            { value: "45", label: "Annual Conferences", icon: Target },
                            { value: "3", label: "Book Awards", icon: Trophy },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center group">
                                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <stat.icon className="text-blue-600" size={24} />
                                </div>
                                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-10 w-1 bg-gradient-to-b from-blue-500 to-cyan-300 rounded-full" />
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
                                    <p className="text-slate-600">Advancing scholarship and dialogue in social philosophy</p>
                                </div>
                            </div>
                            <p className="text-lg text-slate-700 leading-relaxed">
                                NASSP serves as the premier scholarly society dedicated to advancing research,
                                teaching, and public engagement in social philosophy. We foster interdisciplinary
                                dialogue and promote ethical approaches to contemporary social issues.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100">
                            <div className="flex items-center space-x-3 mb-4">
                                <Target className="text-blue-600" size={24} />
                                <h3 className="font-bold text-slate-900">Strategic Goals 2024-2027</h3>
                            </div>
                            <ul className="space-y-3">
                                {[
                                    "Expand global membership and partnerships",
                                    "Enhance early career scholar support",
                                    "Increase public philosophy initiatives",
                                    "Strengthen interdisciplinary collaborations"
                                ].map((goal) => (
                                    <li key={goal} className="flex items-start space-x-3">
                                        <div className="h-2 w-2 bg-blue-500 rounded-full mt-2" />
                                        <span className="text-slate-700">{goal}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="h-10 w-1 bg-gradient-to-b from-cyan-500 to-blue-300 rounded-full" />
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">Journal Partnership</h2>
                                    <p className="text-slate-600">Official journal of the society</p>
                                </div>
                            </div>
                            <p className="text-lg text-slate-700 leading-relaxed">
                                The <span className="font-bold text-slate-900">Journal of Social Philosophy</span> is the
                                flagship publication of NASSP. Society members receive full access to current and
                                archived issues as part of their membership benefits.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl border border-slate-200">
                            <div className="flex items-center space-x-3 mb-4">
                                <BookOpen className="text-slate-600" size={24} />
                                <h3 className="font-bold text-slate-900">NASSP Book Series</h3>
                            </div>
                            <p className="text-slate-700 mb-4">
                                Published by leading academic presses, featuring selected proceedings from our
                                annual conferences.
                            </p>
                            <div className="flex items-center space-x-2 text-sm">
                                {["Routledge", "Palgrave", "Oxford UP"].map((press) => (
                                    <span key={press} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                                        {press}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Activities */}
                <div className="mb-20">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-1 bg-gradient-to-b from-indigo-500 to-purple-300 rounded-full" />
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">Core Activities</h2>
                                <p className="text-slate-600">How we advance social philosophy</p>
                            </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-2">
                            <span>View All Activities</span>
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "International Conferences",
                                description: "Annual gatherings bringing together scholars worldwide to present and discuss cutting-edge research.",
                                icon: Globe,
                                color: "from-blue-500 to-blue-600",
                                stats: "45+ conferences held"
                            },
                            {
                                title: "Book Award Program",
                                description: "Annual recognition of outstanding monographs that advance the field of social philosophy.",
                                icon: Award,
                                color: "from-amber-500 to-amber-600",
                                stats: "3 award categories"
                            },
                            {
                                title: "Global Partnerships",
                                description: "Collaborative sessions with APA, CPA, and other philosophical associations worldwide.",
                                icon: Users,
                                color: "from-emerald-500 to-emerald-600",
                                stats: "12 partner organizations"
                            }
                        ].map((activity) => (
                            <div key={activity.title} className="group relative">
                                <div className="absolute inset-0 bg-gradient-to-r rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                                    style={{ background: `linear-gradient(to right, ${activity.color})` }}
                                />
                                <div className="relative bg-white rounded-2xl border border-slate-200 p-8 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                                    <div className={`inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-r ${activity.color} mb-6`}>
                                        <activity.icon className="text-white" size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{activity.title}</h3>
                                    <p className="text-slate-600 mb-4">{activity.description}</p>
                                    <div className="text-sm font-medium text-slate-500">{activity.stats}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Membership Tiers */}
                <div className="mb-20">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Membership Tiers</h2>
                        <p className="text-slate-600">
                            Choose the membership level that best fits your needs and join our global community
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {membershipTiers.map((tier) => (
                            <div key={tier.name} className={`relative rounded-2xl border-2 p-8 ${tier.popular
                                    ? 'border-blue-300 bg-gradient-to-b from-white to-blue-50 shadow-lg'
                                    : 'border-slate-200'
                                }`}>
                                {tier.popular && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                                            MOST POPULAR
                                        </div>
                                    </div>
                                )}

                                <div className="text-center mb-8">
                                    <div className={`h-16 w-16 rounded-full bg-gradient-to-r ${tier.color} flex items-center justify-center mx-auto mb-4`}>
                                        <Users className="text-white" size={28} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                                    <div className="flex items-baseline justify-center">
                                        <span className="text-4xl font-bold text-slate-900">{tier.price}</span>
                                        <span className="text-slate-500 ml-2">{tier.period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center space-x-3">
                                            <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                                            <span className="text-slate-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${tier.popular
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/25'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}>
                                    Choose {tier.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Upcoming Events */}
                <div className="mb-20">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-1 bg-gradient-to-b from-rose-500 to-pink-300 rounded-full" />
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">Upcoming Events</h2>
                                <p className="text-slate-600">Join our scholarly gatherings</p>
                            </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-2">
                            <Calendar size={18} />
                            <span>View Calendar</span>
                        </button>
                    </div>

                    <div className="space-y-6">
                        {events.map((event) => (
                            <div key={event.title} className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex flex-col items-center justify-center">
                                                <Calendar className="text-blue-600 mb-1" size={20} />
                                                <span className="text-xs font-bold text-slate-900">{event.date.split(' ')[0]}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">{event.title}</h3>
                                            <div className="flex items-center space-x-4 text-sm">
                                                <span className="flex items-center space-x-1 text-slate-600">
                                                    <MapPin size={14} />
                                                    <span>{event.location}</span>
                                                </span>
                                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                    {event.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="flex items-center space-x-2 px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">
                                        <span>Learn More</span>
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Executive Committee */}
                <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-10 text-white">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4">Executive Committee</h2>
                            <p className="text-blue-100/80">
                                Distinguished scholars guiding the society&apos;s direction and initiatives
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { name: "Dr. Sarah Chen", role: "President", institution: "University of Toronto" },
                                { name: "Prof. Marcus Johnson", role: "Vice President", institution: "University of Chicago" },
                                { name: "Dr. Elena Rodriguez", role: "Secretary-Treasurer", institution: "Stanford University" },
                            ].map((officer) => (
                                <div key={officer.name} className="text-center">
                                    <div className="h-20 w-20 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                                        {officer.name.charAt(0)}
                                    </div>
                                    <h3 className="font-bold text-lg mb-1">{officer.name}</h3>
                                    <p className="text-blue-300 mb-2">{officer.role}</p>
                                    <p className="text-blue-100/70 text-sm">{officer.institution}</p>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-10">
                            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300">
                                <Users2 size={18} />
                                <span>View Full Committee</span>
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
                            <h3 className="font-bold text-lg mb-4">Contact NASSP</h3>
                            <div className="space-y-2 text-slate-300 text-sm">
                                <p>North American Society for Social Philosophy</p>
                                <p>P.O. Box 1234, Toronto, ON M5S 1A1</p>
                                <a href="mailto:membership@social-philosophy.org" className="text-blue-300 hover:text-blue-200">
                                    membership@social-philosophy.org
                                </a>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                            <ul className="space-y-2 text-slate-300 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Become a Member</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Conference Information</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Book Award Guidelines</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Society Bylaws</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Official Website</h3>
                            <a
                                href="http://social-philosophy.org"
                                className="inline-flex items-center space-x-2 text-blue-300 hover:text-blue-200"
                            >
                                <span>social-philosophy.org</span>
                                <ExternalLink size={16} />
                            </a>
                            <p className="text-slate-400 text-sm mt-2">
                                Visit our main site for comprehensive information about all society activities.
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                        <p className="text-slate-400 text-sm">
                            © {new Date().getFullYear()} North American Society for Social Philosophy • Established 1984
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}