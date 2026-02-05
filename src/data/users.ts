import { User } from './types';

export const mockUsers: User[] = [
    {
        id: 'user-1',
        email: 'admin@example.com',
        fullName: 'Admin User',
        role: 'ADMIN',
        createdAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'user-2',
        email: 'customer1@example.com',
        fullName: 'John Doe',
        role: 'USER',
        createdAt: '2024-01-02T10:00:00Z',
    },
];
