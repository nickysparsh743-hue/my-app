import { NextResponse } from 'next/server';
import { updateArticleStatus } from '@/lib/db';
import { verifyAdmin } from '@/lib/auth';

export async function PATCH(request, { params }) {
    try {
        const { id } = params;
        const authHeader = request.headers.get('authorization');
        const user = await verifyAdmin(authHeader);

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { status, notes } = await request.json();

        const updatedArticle = await updateArticleStatus(
            id,
            status,
            user.id,
            notes
        );

        return NextResponse.json(updatedArticle);
    } catch (error) {
        console.error('Error updating article:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}