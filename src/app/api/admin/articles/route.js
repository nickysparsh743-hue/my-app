import { NextResponse } from 'next/server';
import { getAllArticles } from '@/lib/db';
import { verifyAdmin } from '@/lib/auth';

export async function GET(request) {
    try {
        // Verify admin access
        const authHeader = request.headers.get('authorization');
        const user = await verifyAdmin(authHeader);

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const articles = await getAllArticles();
        return NextResponse.json(articles);
    } catch (error) {
        console.error('Error fetching articles:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}