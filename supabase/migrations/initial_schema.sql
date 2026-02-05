-- E-commerce Initial Schema
-- Generated on 2026-02-05

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Code Groups
CREATE TABLE code_groups (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- 2. Common Codes
CREATE TABLE common_codes (
    code VARCHAR(50) PRIMARY KEY,
    group_id VARCHAR(50) NOT NULL REFERENCES code_groups(id),
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- 3. Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(20) DEFAULT 'USER' CHECK (role IN ('ADMIN', 'USER')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC NOT NULL DEFAULT 0,
    stock INTEGER NOT NULL DEFAULT 0,
    category_code VARCHAR(50) REFERENCES common_codes(code),
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    total_price NUMERIC NOT NULL DEFAULT 0,
    status_code VARCHAR(50) NOT NULL REFERENCES common_codes(code),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC NOT NULL
);

-- Initial Data
INSERT INTO code_groups (id, name, description) VALUES 
('ORDER_STATUS', 'Order Statuses', 'Possible states of an order'),
('PRODUCT_CATEGORY', 'Product Categories', 'Categories for products');

INSERT INTO common_codes (code, group_id, name, description) VALUES 
('PENDING', 'ORDER_STATUS', 'Pending', 'Order placed but not paid'),
('PAID', 'ORDER_STATUS', 'Paid', 'Payment confirmed'),
('SHIPPED', 'ORDER_STATUS', 'Shipped', 'Items are on the way'),
('CANCELLED', 'ORDER_STATUS', 'Cancelled', 'Order cancelled by user or admin'),
('ELECTRONICS', 'PRODUCT_CATEGORY', 'Electronics', 'Electronic gadgets and devices'),
('FASHION', 'PRODUCT_CATEGORY', 'Fashion', 'Clothing and accessories'),
('HOME', 'PRODUCT_CATEGORY', 'Home & Kitchen', 'Home appliances and kitchenware');

-- Initial Products
INSERT INTO products (name, description, price, stock, category_code, image_url) VALUES 
('Wireless Mouse', 'High-precision wireless optical mouse.', 25000, 100, 'ELECTRONICS', 'https://example.com/mouse.jpg'),
('Mechanical Keyboard', 'RGB mechanical keyboard with blue switches.', 75000, 50, 'ELECTRONICS', 'https://example.com/keyboard.jpg'),
('Leather Wallet', 'Genuine leather bifold wallet.', 45000, 200, 'FASHION', 'https://example.com/wallet.jpg');
