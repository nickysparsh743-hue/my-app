// src/app/not-found.js - COMPLETE FILE
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="text-6xl mb-4">🚧</div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                    Page Coming Soon
                </h1>
                <p className="text-gray-600 mb-6">
                    This feature is currently under development. Check back later!
                </p>
                <Link
                    href="/"
                    className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}