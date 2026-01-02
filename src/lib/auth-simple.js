// src/lib/auth-simple.js
// Simple auth utility for development

const users = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123', // In production, use hashed passwords
        role: 'ADMIN',
        status: 'ACTIVE'
    },
    {
        id: '2',
        name: 'Author User',
        email: 'author@example.com',
        password: 'author123',
        role: 'AUTHOR',
        status: 'ACTIVE'
    }
];

export async function verifyAuthSimple(token) {
    // For development: token is just the user ID
    if (!token) return null;

    const user = users.find(u => u.id === token);
    return user || null;
}

export async function verifyAdminSimple(token) {
    const user = await verifyAuthSimple(token);
    return user && user.role === 'ADMIN' ? user : null;
}

export async function loginUser(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    return user || null;
}