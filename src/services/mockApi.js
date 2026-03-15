import {
    mockUsers,
    mockFriendships,
    mockBlockedUsers
} from '../mocks/users';
import {
    mockArticles,
    mockComments,
    mockLikes
} from '../mocks/articles';

// Simuler un délai réseau
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Stockage local pour simuler la persistance
const getStorageData = (key, defaultValue) => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
};

const setStorageData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

// Initialiser les données si nécessaire
if (!localStorage.getItem('users')) {
    setStorageData('users', mockUsers);
    setStorageData('friendships', mockFriendships);
    setStorageData('blockedUsers', mockBlockedUsers);
    setStorageData('articles', mockArticles);
    setStorageData('comments', mockComments);
    setStorageData('likes', mockLikes);
}

export const mockApi = {
    // Authentification
    async login(username, password) {
        await delay(1500);
        const users = mockUsers; //getStorageData('users', mockUsers);
        const user = users.find((u) => u.username === username && u.password === password);

        if (!user) {
            throw new Error("Nom d'utilisateur ou mot de passe incorrect");
        }

        const {
            password: _,
            ...userWithoutPassword
        } = user;
        return userWithoutPassword;
    },

    async register(username, fullName, password) {
        await delay(500);
        const users = getStorageData('users', mockUsers);

        if (users.find((u) => u.username === username)) {
            throw new Error("Ce nom d'utilisateur existe déjà");
        }

        const newUser = {
            id: Date.now().toString(),
            username,
            fullName,
            password,
            createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        setStorageData('users', users);

        const {
            password: _,
            ...userWithoutPassword
        } = newUser;
        return userWithoutPassword;
    },

    // Utilisateurs
    async searchUsers(query, currentUserId) {
        await delay(300);
        const users = getStorageData('users', mockUsers);

        return users
            .filter(
                (u) =>
                u.id !== currentUserId &&
                u.username.toLowerCase().includes(query.toLowerCase())
            )
            .map(({
                password,
                ...user
            }) => user);
    },

    async getUserById(userId) {
        await delay(200);
        const users = getStorageData('users', mockUsers);
        const user = users.find((u) => u.id === userId);

        if (!user) throw new Error('Utilisateur non trouvé');

        const {
            password,
            ...userWithoutPassword
        } = user;
        return userWithoutPassword;
    },

    // Amis
    async getFriends(userId) {
        await delay(300);
        const friendships = getStorageData('friendships', mockFriendships);
        const users = getStorageData('users', mockUsers);

        const userFriendships = friendships.filter(
            (f) => (f.userId === userId || f.friendId === userId) && f.status === 'accepted'
        );

        return userFriendships.map((f) => {
            const friendId = f.userId === userId ? f.friendId : f.userId;
            const friend = users.find((u) => u.id === friendId);
            const {
                password,
                ...friendWithoutPassword
            } = friend;
            return {
                ...friendWithoutPassword,
                friendshipDate: f.createdAt
            };
        });
    },

    async getPendingRequests(userId) {
        await delay(300);
        const friendships = getStorageData('friendships', mockFriendships);
        const users = getStorageData('users', mockUsers);

        const pending = friendships.filter(
            (f) => f.friendId === userId && f.status === 'pending'
        );

        return pending.map((f) => {
            const requester = users.find((u) => u.id === f.userId);
            const {
                password,
                ...requesterWithoutPassword
            } = requester;
            return {
                ...requesterWithoutPassword,
                requestDate: f.createdAt
            };
        });
    },

    async sendFriendRequest(userId, friendId) {
        await delay(400);
        const friendships = getStorageData('friendships', mockFriendships);

        const existing = friendships.find(
            (f) =>
            (f.userId === userId && f.friendId === friendId) ||
            (f.userId === friendId && f.friendId === userId)
        );

        if (existing) {
            throw new Error('Une demande existe déjà');
        }

        friendships.push({
            userId,
            friendId,
            status: 'pending',
            createdAt: new Date().toISOString(),
        });

        setStorageData('friendships', friendships);
        return {
            success: true
        };
    },

    async acceptFriendRequest(userId, friendId) {
        await delay(400);
        const friendships = getStorageData('friendships', mockFriendships);

        const friendship = friendships.find(
            (f) => f.userId === friendId && f.friendId === userId && f.status === 'pending'
        );

        if (friendship) {
            friendship.status = 'accepted';
            setStorageData('friendships', friendships);
        }

        return {
            success: true
        };
    },

    async removeFriend(userId, friendId) {
        await delay(400);
        const friendships = getStorageData('friendships', mockFriendships);

        const filtered = friendships.filter(
            (f) =>
            !(
                (f.userId === userId && f.friendId === friendId) ||
                (f.userId === friendId && f.friendId === userId)
            )
        );

        setStorageData('friendships', filtered);
        return {
            success: true
        };
    },

    async blockUser(userId, blockedUserId) {
        await delay(400);
        const blockedUsers = getStorageData('blockedUsers', mockBlockedUsers);

        if (!blockedUsers.find((b) => b.userId === userId && b.blockedUserId === blockedUserId)) {
            blockedUsers.push({
                userId,
                blockedUserId
            });
            setStorageData('blockedUsers', blockedUsers);
        }

        // Supprimer l'amitié
        await this.removeFriend(userId, blockedUserId);

        return {
            success: true
        };
    },

    async getBlockedUsers(userId) {
        await delay(300);
        const blockedUsers = getStorageData('blockedUsers', mockBlockedUsers);
        const users = getStorageData('users', mockUsers);

        const blocked = blockedUsers.filter((b) => b.userId === userId);

        return blocked.map((b) => {
            const user = users.find((u) => u.id === b.blockedUserId);
            const {
                password,
                ...userWithoutPassword
            } = user;
            return userWithoutPassword;
        });
    },

    // Articles
    async getArticles(userId) {
        await delay(400);
        const articles = getStorageData('articles', mockArticles);
        const friendships = getStorageData('friendships', mockFriendships);
        const blockedUsers = getStorageData('blockedUsers', mockBlockedUsers);
        const users = getStorageData('users', mockUsers);

        // Obtenir les IDs des amis acceptés
        const friendIds = friendships
            .filter(
                (f) => (f.userId === userId || f.friendId === userId) && f.status === 'accepted'
            )
            .map((f) => (f.userId === userId ? f.friendId : f.userId));

        // Obtenir les IDs des utilisateurs bloqués
        const blockedIds = blockedUsers
            .filter((b) => b.userId === userId)
            .map((b) => b.blockedUserId);

        // Filtrer les articles
        const visibleArticles = articles.filter((a) => {
            // Articles de l'utilisateur
            if (a.authorId === userId) return true;

            // Articles publics des amis non bloqués
            if (a.isPublic && friendIds.includes(a.authorId) && !blockedIds.includes(a.authorId)) {
                return true;
            }

            return false;
        });

        // Ajouter les informations de l'auteur
        return visibleArticles
            .map((a) => {
                const author = users.find((u) => u.id === a.authorId);
                return {
                    ...a,
                    author: {
                        id: author.id,
                        username: author.username,
                        fullName: author.fullName,
                    },
                };
            })
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },

    // Articles par auteur
    async getArticlesByAuthor(userId) {
        await delay(300);
        const articles = getStorageData('articles', mockArticles);

        return articles
            .filter((a) => a.authorId === userId)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },

    async getArticleById(articleId) {
        const articles = getStorageData('articles', mockArticles);
        const users = getStorageData('users', mockUsers);
        const article = articles.find((a) => a.id === articleId);

        if (!article) return null;

        const author = users.find((u) => u.id === article.authorId);

        return {
            ...article,
            authorName: author ? author.fullName : 'Inconnu',
            authorUsername: author ?.username || 'inconnu',
            author: {
                id: author ?.id || '',
                username: author ?.username || '',
                fullName: author ?.fullName || '',
            },
        };
    },

    async createArticle(data) {
        await delay(500);
        const articles = getStorageData('articles', mockArticles);

        const newArticle = {
            id: Date.now().toString(),
            authorId: data.authorId,
            title: data.title,
            content: data.content,
            isPublic: data.isPublic,
            allowComments: data.allowComments,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        articles.push(newArticle);
        setStorageData('articles', articles);
        return newArticle;
    },

    async updateArticle(articleId, data) {
        await delay(500);
        const articles = getStorageData('articles', mockArticles);
        const article = articles.find((a) => a.id === articleId);

        if (!article) throw new Error('Article non trouvé');

        article.title = data.title;
        article.content = data.content;
        article.isPublic = data.isPublic;
        article.allowComments = data.allowComments;
        article.updatedAt = new Date().toISOString();

        setStorageData('articles', articles);
        return article;
    },

    async deleteArticle(articleId, userId) {
        await delay(400);
        const articles = getStorageData('articles', mockArticles);
        const article = articles.find((a) => a.id === articleId);

        if (!article) throw new Error('Article non trouvé');
        if (userId && article.authorId !== userId) throw new Error('Non autorisé');

        const filtered = articles.filter((a) => a.id !== articleId);
        setStorageData('articles', filtered);

        const comments = getStorageData('comments', mockComments);
        setStorageData(
            'comments',
            comments.filter((c) => c.articleId !== articleId)
        );

        const likes = getStorageData('likes', mockLikes);
        setStorageData(
            'likes',
            likes.filter((l) => l.articleId !== articleId)
        );

        return {
            success: true
        };
    },

    // Commentaires
    addComment(comment) {
        const comments = getStorageData('comments', mockComments);
        comments.push(comment);
        setStorageData('comments', comments);
    },

    getComments() {
        return getStorageData('comments', mockComments);
    },

    getCommentsByArticleId(articleId) {
        const comments = getStorageData('comments', mockComments);
        return comments.filter((c) => c.articleId === articleId);
    },

    deleteCommentsByArticleId(articleId) {
        const comments = getStorageData('comments', mockComments);
        setStorageData(
            'comments',
            comments.filter((c) => c.articleId !== articleId)
        );
    },

    // Likes
    toggleLike(articleId, userId) {
        const likes = getStorageData('likes', mockLikes);
        const existing = likes.findIndex(
            (l) => l.articleId === articleId && l.userId === userId
        );

        if (existing >= 0) {
            likes.splice(existing, 1);
        } else {
            likes.push({
                articleId,
                userId
            });
        }

        setStorageData('likes', likes);
    },

    getLikesCount(articleId) {
        const likes = getStorageData('likes', mockLikes);
        return likes.filter((l) => l.articleId === articleId).length;
    },

    isLiked(articleId, userId) {
        const likes = getStorageData('likes', mockLikes);
        return likes.some((l) => l.articleId === articleId && l.userId === userId);
    },

    getFriendship(userId, friendId) {
        const friendships = getStorageData('friendships', mockFriendships);

        return (
            friendships.find(
                (f) =>
                (f.userId === userId && f.friendId === friendId) ||
                (f.userId === friendId && f.friendId === userId)
            ) || null
        );
    },
};