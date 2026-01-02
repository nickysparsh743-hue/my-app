"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
    ChevronDown,
    Menu,
    X,
    Mail,
    Search,
    Globe,
    User,
    BookOpen,
    FileText,
    Users,
    LogIn,
    LogOut,
    UserPlus,
    BarChart3,
    ClipboardCheck,
    Upload,
    FolderOpen
} from "lucide-react";

export default function Navbar() {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const navRef = useRef(null);
    const searchRef = useRef(null);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setActiveDropdown(null);
            }
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setSearchOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleDropdown = (name) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    const dropdowns = [
        {
            id: "about",
            title: "Journal",
            icon: BookOpen,
            items: [
                { name: "Journal Metrics", href: "/about/journal-metrics", icon: BarChart3 },
                { name: "Aims & Scope", href: "/about/aims-scope", icon: Target },
                { name: "Editorial Board", href: "/about/editorial-board", icon: Users },
                { name: "Review Process", href: "/about/review-process", icon: ClipboardCheck },
                { name: "Ethics Policy", href: "/about/ethics", icon: Shield },
            ],
        },
        {
            id: "author",
            title: "Authors",
            icon: FileText,
            items: [
                { name: "Author Guidelines", href: "/author/author-guidelines", icon: FileText },
                { name: "Submission Template", href: "/author/template", icon: Download },
                { name: "Copyright Policy", href: "/author/copyright", icon: Copyright },
                { name: "Open Access", href: "/author/open-access", icon: Unlock },
                { name: "Publication Ethics", href: "/author/ethics", icon: Scale },
            ],
        },
        {
            id: "submission",
            title: "Submit",
            icon: Upload,
            items: [
                { name: "Submit Manuscript", href: "/add-submission", icon: Upload, highlight: true },
                { name: "My Submissions", href: "/my-submissions", icon: FolderOpen },
                { name: "Track Status", href: "/submission/track", icon: Clock },
                { name: "Submission Guidelines", href: "/submission/guidelines", icon: ListChecks },
            ],
        },
        {
            id: "issues",
            title: "Issues",
            icon: Globe,
            items: [
                { name: "Current Issue", href: "/issues/current", icon: Star },
                { name: "Archive", href: "/issues/archive", icon: Archive },
                { name: "Forthcoming", href: "/issues/forthcoming", icon: Calendar },
                { name: "Most Cited", href: "/issues/most-cited", icon: TrendingUp },
            ],
        },
    ];

    const accountItems = [
        { name: "Register", href: "/accounts/register", icon: UserPlus },
        { name: "Login", href: "/accounts/login", icon: LogIn },
        { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Profile", href: "/profile", icon: User },
        { name: "Sign Out", href: "/signout", icon: LogOut },
    ];

    return (
        <>
            {/* Top Announcement Bar */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <div className="max-w-7xl mx-auto px-4 py-2">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                            <span className="hidden md:inline-flex items-center">
                                <span className="inline-flex items-center px-2 py-1 bg-white/20 rounded-full text-xs">
                                    <Clock size={12} className="mr-1" />
                                    Latest Issue: Vol. 52, Issue 3
                                </span>
                            </span>
                            <span>Impact Factor: 2.8</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/subscribe" className="hover:underline">
                                Subscribe
                            </Link>
                            <span className="hidden md:inline">|</span>
                            <Link href="/alerts" className="hidden md:inline hover:underline">
                                Email Alerts
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav
                ref={navRef}
                className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                        ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-slate-200/50'
                        : 'bg-white/90 backdrop-blur-md border-b border-slate-200'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">

                        {/* Logo Section */}
                        <div className="flex items-center space-x-8">
                            <Link href="/" className="flex items-center space-x-3 group">
                                <div className="relative">
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                                        <span className="text-white font-bold text-lg">JSP</span>
                                    </div>
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                </div>
                                <div>
                                    <div className="text-lg font-serif font-bold text-slate-900 leading-tight">
                                        Journal of Social Philosophy
                                    </div>
                                    <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                                        International Quarterly
                                    </div>
                                </div>
                            </Link>

                            {/* Desktop Navigation Links */}
                            <div className="hidden lg:flex items-center space-x-1">
                                <Link
                                    href="/"
                                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex items-center space-x-2"
                                >
                                    <Home size={16} />
                                    <span>Home</span>
                                </Link>

                                {dropdowns.map((drop) => (
                                    <DesktopDropdown
                                        key={drop.id}
                                        title={drop.title}
                                        icon={drop.icon}
                                        items={drop.items}
                                        isOpen={activeDropdown === drop.id}
                                        onClick={() => toggleDropdown(drop.id)}
                                    />
                                ))}

                                <Link
                                    href="/society-information"
                                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex items-center space-x-2"
                                >
                                    <Users size={16} />
                                    <span>Society</span>
                                </Link>
                            </div>
                        </div>

                        {/* Right Section: Search & Actions */}
                        <div className="flex items-center space-x-4">

                            {/* Search */}
                            <div ref={searchRef} className="relative">
                                <button
                                    onClick={() => setSearchOpen(!searchOpen)}
                                    className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    <Search size={20} />
                                </button>

                                {searchOpen && (
                                    <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <div className="p-4">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                                                <input
                                                    type="text"
                                                    placeholder="Search articles, authors, keywords..."
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="mt-3 text-xs text-slate-500">
                                                Press Enter to search
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Contact */}
                            <a
                                href="mailto:editor@jspjournal.org"
                                className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 hover:text-blue-800 hover:from-blue-100 hover:to-indigo-100 rounded-lg transition-all duration-200 border border-blue-100 group"
                                title="Contact Editorial Office"
                            >
                                <Mail size={18} />
                                <span className="font-medium text-sm">Contact</span>
                            </a>

                            {/* Account Dropdown */}
                            <DesktopDropdown
                                title="Account"
                                icon={User}
                                items={accountItems}
                                isOpen={activeDropdown === 'account'}
                                onClick={() => toggleDropdown('account')}
                                align="right"
                            />

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-colors"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-slate-100 shadow-2xl animate-in slide-in-from-top duration-200">
                        <div className="px-4 pt-4 pb-6 space-y-1">

                            {/* Search in Mobile */}
                            <div className="mb-4 px-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Search journal..."
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            </div>

                            {/* Mobile Links */}
                            <Link
                                href="/"
                                className="flex items-center px-4 py-3 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Home size={20} className="mr-3" />
                                Home
                            </Link>

                            {dropdowns.map((drop) => (
                                <MobileDropdown
                                    key={drop.id}
                                    title={drop.title}
                                    icon={drop.icon}
                                    items={drop.items}
                                    isOpen={activeDropdown === drop.id}
                                    onClick={() => toggleDropdown(drop.id)}
                                />
                            ))}

                            <Link
                                href="/society-information"
                                className="flex items-center px-4 py-3 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Users size={20} className="mr-3" />
                                Society Information
                            </Link>

                            <Link
                                href="/contact"
                                className="flex items-center px-4 py-3 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Mail size={20} className="mr-3" />
                                Contact
                            </Link>

                            {/* Account Section in Mobile */}
                            <div className="pt-4 mt-4 border-t border-slate-100">
                                <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold px-4 mb-2">
                                    Account
                                </div>
                                {accountItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="flex items-center px-4 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.icon && <item.icon size={18} className="mr-3" />}
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}

function DesktopDropdown({ title, icon: Icon, items, isOpen, onClick, align = "left" }) {
    const IconComponent = Icon;

    return (
        <div className="relative">
            <button
                onClick={onClick}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isOpen
                        ? "text-blue-600 bg-blue-50"
                        : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                    }`}
            >
                {IconComponent && <IconComponent size={16} />}
                <span>{title}</span>
                <ChevronDown
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    size={16}
                />
            </button>

            {isOpen && (
                <div
                    className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-2 w-72 origin-top bg-white border border-slate-200 rounded-xl shadow-2xl py-3 ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in slide-in-from-top-2 duration-200`}
                >
                    {items.map((item, idx) => (
                        <Link
                            key={idx}
                            href={item.href}
                            className={`flex items-center space-x-3 px-4 py-3 text-sm transition-colors group ${item.highlight
                                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-semibold border-y border-slate-100 my-2'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                                }`}
                        >
                            {item.icon && <item.icon size={16} className="text-slate-400 group-hover:text-blue-500" />}
                            <span>{item.name}</span>
                            {item.highlight && (
                                <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    New
                                </span>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

function MobileDropdown({ title, icon: Icon, items, isOpen, onClick }) {
    const IconComponent = Icon;

    return (
        <div className="border-b border-slate-50 last:border-0">
            <button
                onClick={onClick}
                className="flex items-center justify-between w-full px-4 py-4 text-base font-medium text-slate-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
                <div className="flex items-center space-x-3">
                    {IconComponent && <IconComponent size={20} />}
                    <span>{title}</span>
                </div>
                <ChevronDown
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    size={20}
                />
            </button>

            {isOpen && (
                <div className="bg-slate-50/50 mx-4 mb-4 rounded-xl p-2 space-y-1 animate-in fade-in duration-200">
                    {items.map((item, idx) => (
                        <Link
                            key={idx}
                            href={item.href}
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-600 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
                        >
                            {item.icon && <item.icon size={16} className="text-slate-400" />}
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

// Additional icon imports
import {
    Home,
    Target,
    Shield,
    Download,
    Copyright,
    Unlock,
    Scale,
    Clock,
    ListChecks,
    Star,
    Archive,
    Calendar,
    TrendingUp,
    LayoutDashboard
} from "lucide-react";