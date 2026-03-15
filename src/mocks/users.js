export const mockUsers = [{
        id: '1',
        username: 'marie_dubois',
        fullName: 'Marie Dubois',
        password: 'password123',
        createdAt: '2024-01-15T10:00:00Z'
    },
    {
        id: '2',
        username: 'jean_martin',
        fullName: 'Jean Martin',
        password: 'password123',
        createdAt: '2024-01-20T14:30:00Z'
    },
    {
        id: '3',
        username: 'ansata',
        fullName: 'Sophie Bernard',
        password: 'passer',
        createdAt: '2024-02-01T09:15:00Z'
    },
    {
        id: '4',
        username: 'lucas_petit',
        fullName: 'Lucas Petit',
        password: 'password123',
        createdAt: '2024-02-10T16:45:00Z'
    },
    {
        id: '5',
        username: 'emma_rousseau',
        fullName: 'Emma Rousseau',
        password: 'password123',
        createdAt: '2024-02-15T11:20:00Z'
    }
];

export const mockFriendships = [{
        userId: '1',
        friendId: '2',
        status: 'accepted',
        createdAt: '2024-01-25T10:00:00Z'
    },
    {
        userId: '1',
        friendId: '3',
        status: 'accepted',
        createdAt: '2024-02-05T14:30:00Z'
    },
    {
        userId: '1',
        friendId: '4',
        status: 'pending',
        createdAt: '2024-02-20T09:15:00Z'
    },
    {
        userId: '2',
        friendId: '3',
        status: 'accepted',
        createdAt: '2024-02-08T16:45:00Z'
    },
    {
        userId: '2',
        friendId: '5',
        status: 'accepted',
        createdAt: '2024-02-18T11:20:00Z'
    }
];

export const mockBlockedUsers = [{
    userId: '1',
    blockedUserId: '5'
}];