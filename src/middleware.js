// src/middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
    // Allow all requests during development
    // In production, you'll add authentication checks here
    return NextResponse.next();
}

// No routes protected for now
export const config = {
    matcher: [],
};