export type UserRole = 'ADMIN' | 'USER';

export interface User {
    id: string;
    email: string;
    fullName: string;
    role: UserRole;
    createdAt: string;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl: string | null;
    createdAt: string;
}

export interface Order {
    id: string;
    userId: string;
    totalPrice: number;
    status: 'PENDING' | 'PAID' | 'SHIPPED' | 'CANCELLED';
    createdAt: string;
}

export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    quantity: number;
    unitPrice: number;
}
