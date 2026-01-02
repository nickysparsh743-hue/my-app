// src/lib/auth.js
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

// Generate JWT token
export function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

// Verify JWT token
export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
}

// Verify user authentication
export async function verifyAuth(token) {
    if (!token) return null;

    try {
        const decoded = verifyToken(token);
        if (!decoded) return null;

        // Check if user still exists in database
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, email: true, role: true, name: true, status: true }
        });

        if (!user || user.status !== 'ACTIVE') {
            return null;
        }

        return user;
    } catch (error) {
        console.error('Auth verification error:', error);
        return null;
    }
}

// Verify admin access
export async function verifyAdmin(token) {
    const user = await verifyAuth(token);
    return user && user.role === 'ADMIN' ? user : null;
}

// Password hashing (use bcrypt in production)
export async function hashPassword(password) {
    // In production, use: return bcrypt.hash(password, 10);
    return password; // For development only - use bcrypt in production
}

export async function comparePassword(password, hashedPassword) {
    // In production, use: return bcrypt.compare(password, hashedPassword);
    return password === hashedPassword; // For development only
}