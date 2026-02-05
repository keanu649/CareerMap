import { Product } from './types';

export const mockProducts: Product[] = [
    {
        id: 'prod-1',
        name: 'Wireless Mouse',
        description: 'High-precision wireless optical mouse.',
        price: 25000,
        stock: 100,
        category: 'Electronics',
        imageUrl: 'https://example.com/mouse.jpg',
        createdAt: '2024-01-01T12:00:00Z',
    },
    {
        id: 'prod-2',
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with blue switches.',
        price: 75000,
        stock: 50,
        category: 'Electronics',
        imageUrl: 'https://example.com/keyboard.jpg',
        createdAt: '2024-01-02T15:00:00Z',
    },
    {
        id: 'prod-3',
        name: 'Leather Wallet',
        description: 'Genuine leather bifold wallet.',
        price: 45000,
        stock: 200,
        category: 'Fashion',
        imageUrl: 'https://example.com/wallet.jpg',
        createdAt: '2024-01-03T09:00:00Z',
    },
];
