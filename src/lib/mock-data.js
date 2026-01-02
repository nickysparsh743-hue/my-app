// Mock data for development
export const MOCK_USERS = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'ADMIN',
        status: 'ACTIVE',
        institution: 'Journal of Social Philosophy',
        department: 'Editorial Board',
        orcid: '0000-0001-2345-6789',
        bio: 'Editor-in-Chief with 20+ years experience in social philosophy.',
        expertise: ['Social Ontology', 'Political Philosophy', 'Ethics']
    },
    {
        id: '2',
        name: 'Dr. Sarah Chen',
        email: 'author@example.com',
        password: 'author123',
        role: 'AUTHOR',
        status: 'ACTIVE',
        institution: 'University of Toronto',
        department: 'Department of Philosophy',
        orcid: '0000-0002-3456-7890',
        bio: 'Senior researcher specializing in AI ethics and social philosophy.',
        expertise: ['AI Ethics', 'Social Philosophy', 'Digital Ethics']
    },
    {
        id: '3',
        name: 'Prof. Marcus Lee',
        email: 'reviewer@example.com',
        password: 'reviewer123',
        role: 'REVIEWER',
        status: 'ACTIVE',
        institution: 'University of Chicago',
        department: 'Philosophy Department',
        orcid: '0000-0003-4567-8901',
        bio: 'Expert in social ontology and political philosophy.',
        expertise: ['Social Ontology', 'Political Theory', 'Ethics']
    }
];

export const MOCK_ARTICLES = [
    {
        id: '1',
        title: 'Ethics of AI Governance in Social Philosophy',
        abstract: 'This paper explores the ethical implications of artificial intelligence in contemporary social philosophy frameworks, examining how AI systems impact social structures and individual autonomy.',
        keywords: ['AI Ethics', 'Social Philosophy', 'Governance', 'Autonomy'],
        authorId: '2',
        author: MOCK_USERS[1],
        fileUrl: '#',
        fileName: 'ai_ethics_governance.pdf',
        fileSize: 2456789,
        status: 'PENDING',
        adminNotes: '',
        adminId: null,
        admin: null,
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
        reviewedAt: null
    },
    {
        id: '2',
        title: 'Social Ontology in the Digital Age',
        abstract: 'Examining how digital technologies reshape social ontology and collective intentionality, with focus on online communities and virtual social spaces.',
        keywords: ['Social Ontology', 'Digital Ethics', 'Collective Intentionality', 'Online Communities'],
        authorId: '2',
        author: MOCK_USERS[1],
        fileUrl: '#',
        fileName: 'social_ontology_digital.pdf',
        fileSize: 3123456,
        status: 'UNDER_REVIEW',
        adminNotes: 'Assigned to two reviewers. Expected completion: Feb 15, 2024.',
        adminId: '1',
        admin: MOCK_USERS[0],
        createdAt: '2024-01-10T14:20:00Z',
        updatedAt: '2024-01-12T09:15:00Z',
        reviewedAt: '2024-01-12T09:15:00Z'
    },
    {
        id: '3',
        title: 'Global Justice Framework for Climate Ethics',
        abstract: 'Developing a cosmopolitan framework for addressing climate justice issues through principles of distributive justice and human rights.',
        keywords: ['Global Justice', 'Climate Ethics', 'Cosmopolitanism', 'Human Rights'],
        authorId: '2',
        author: MOCK_USERS[1],
        fileUrl: '#',
        fileName: 'global_justice_climate.pdf',
        fileSize: 1890123,
        status: 'APPROVED',
        adminNotes: 'Excellent contribution to climate ethics literature. Recommended for publication.',
        adminId: '1',
        admin: MOCK_USERS[0],
        createdAt: '2024-01-05T11:45:00Z',
        updatedAt: '2024-01-08T16:30:00Z',
        reviewedAt: '2024-01-08T16:30:00Z'
    },
    {
        id: '4',
        title: 'Care Ethics Revisited: A Relational Approach',
        abstract: 'Re-examining care ethics through a relational autonomy lens, with implications for healthcare policy and social welfare.',
        keywords: ['Care Ethics', 'Relational Autonomy', 'Feminist Philosophy', 'Healthcare Ethics'],
        authorId: '2',
        author: MOCK_USERS[1],
        fileUrl: '#',
        fileName: 'care_ethics_revisited.pdf',
        fileSize: 2789012,
        status: 'REJECTED',
        adminNotes: 'Does not meet journal scope requirements. Recommended for submission to healthcare ethics journal.',
        adminId: '1',
        admin: MOCK_USERS[0],
        createdAt: '2023-12-28T09:15:00Z',
        updatedAt: '2024-01-03T14:45:00Z',
        reviewedAt: '2024-01-03T14:45:00Z'
    },
    {
        id: '5',
        title: 'Democratic Theory in Multicultural Societies',
        abstract: 'Analyzing democratic theory adaptations for multicultural societies, focusing on deliberative democracy and inclusion.',
        keywords: ['Democratic Theory', 'Multiculturalism', 'Deliberative Democracy', 'Inclusion'],
        authorId: '2',
        author: MOCK_USERS[1],
        fileUrl: '#',
        fileName: 'democratic_theory_multicultural.pdf',
        fileSize: 2210456,
        status: 'REVISION_REQUESTED',
        adminNotes: 'Minor revisions requested: strengthen methodology section, add comparative analysis.',
        adminId: '1',
        admin: MOCK_USERS[0],
        createdAt: '2023-12-20T16:45:00Z',
        updatedAt: '2024-01-02T11:20:00Z',
        reviewedAt: '2024-01-02T11:20:00Z'
    }
];

export const MOCK_STATS = {
    totalArticles: 45,
    pendingArticles: 12,
    underReviewArticles: 8,
    approvedArticles: 15,
    rejectedArticles: 10,
    revisionRequestedArticles: 5,
    totalUsers: 123,
    averageDecisionTime: 47,
    acceptanceRate: 33
};

// Helper functions
export const getCurrentUser = () => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('isAuthenticated') === 'true';
};

export const getUserArticles = (userId) => {
    return MOCK_ARTICLES.filter(article => article.authorId === userId);
};

export const getAllArticles = () => {
    return MOCK_ARTICLES;
};

export const getDashboardStats = () => {
    return MOCK_STATS;
};

export const loginUser = (email, password) => {
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (user) {
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    return null;
};

export const createArticle = (articleData) => {
    const newArticle = {
        id: Date.now().toString(),
        ...articleData,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    // In a real app, this would be saved to database
    // For mock, we'll jusst return it
    return newArticle;
};

export const updateArticleStatus = (articleId, status, adminId, adminNotes = '') => {
    const article = MOCK_ARTICLES.find(a => a.id === articleId);
    if (article) {
        article.status = status;
        article.adminId = adminId;
        article.adminNotes = adminNotes;
        article.reviewedAt = new Date().toISOString();
        article.updatedAt = new Date().toISOString();
        return article;
    }
    return null;
};