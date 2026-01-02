import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createUser(userData) {
    return prisma.user.create({
        data: {
            name: userData.name,
            email: userData.email,
            password: userData.password, // Hash this before storing!
            role: userData.role || 'AUTHOR',
            status: 'PENDING'
        }
    });
}

export async function findUserByEmail(email) {
    return prisma.user.findUnique({
        where: { email }
    });
}

export async function createArticle(articleData) {
    return prisma.article.create({
        data: {
            title: articleData.title,
            abstract: articleData.abstract,
            keywords: articleData.keywords,
            authorId: articleData.authorId,
            fileUrl: articleData.fileUrl,
            fileName: articleData.fileName,
            fileSize: articleData.fileSize,
            status: 'PENDING'
        }
    });
}

export async function getUserArticles(userId) {
    return prisma.article.findMany({
        where: { authorId: userId },
        orderBy: { createdAt: 'desc' }
    });
}

export async function getAllArticles() {
    return prisma.article.findMany({
        include: {
            author: {
                select: { name: true, email: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
}

export async function updateArticleStatus(articleId, status, adminId, adminNotes = '') {
    return prisma.article.update({
        where: { id: articleId },
        data: {
            status,
            adminId,
            adminNotes,
            reviewedAt: new Date()
        }
    });
}

export async function getUserProfile(userId) {
    return prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            articles: {
                select: {
                    id: true,
                    title: true,
                    status: true,
                    createdAt: true
                }
            }
        }
    });
}

export async function updateUserProfile(userId, userData) {
    return prisma.user.update({
        where: { id: userId },
        data: userData
    });
}

export async function getDashboardStats() {
    const [
        totalArticles,
        pendingArticles,
        underReviewArticles,
        approvedArticles,
        rejectedArticles,
        totalUsers
    ] = await Promise.all([
        prisma.article.count(),
        prisma.article.count({ where: { status: 'PENDING' } }),
        prisma.article.count({ where: { status: 'UNDER_REVIEW' } }),
        prisma.article.count({ where: { status: 'APPROVED' } }),
        prisma.article.count({ where: { status: 'REJECTED' } }),
        prisma.user.count()
    ]);

    return {
        totalArticles,
        pendingArticles,
        underReviewArticles,
        approvedArticles,
        rejectedArticles,
        totalUsers
    };
}