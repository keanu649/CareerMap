import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, User, Github, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from './lib/supabase';
import { Product } from './data/types';
import ProductCard from './components/ProductCard';

const App: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [cartCount, setCartCount] = useState<number>(0);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [categories, setCategories] = useState<string[]>(['All']);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch Products from Supabase
            const { data: productData, error: productError } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (productError) throw productError;

            // Transform Supabase snake_case columns to Frontend camelCase types
            const transformedProducts: Product[] = (productData || []).map((p: any) => ({
                id: p.id,
                name: p.name,
                description: p.description || '',
                price: Number(p.price),
                stock: p.stock || 0,
                category: p.category_code || 'Other',
                imageUrl: p.image_url || null,
                createdAt: p.created_at || new Date().toISOString()
            }));

            setProducts(transformedProducts);

            // Extract unique categories from fetched products
            const uniqueCategories = ['All', ...new Set(transformedProducts.map((p: Product) => p.category))];
            setCategories(uniqueCategories);
        } catch (error) {
            console.error('Error fetching data from Supabase:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter((p: Product) => p.category === selectedCategory);

    const handleAddToCart = () => {
        setCartCount((prev: number) => prev + 1);
    };

    return (
        <div className="min-h-screen bg-background selection:bg-accent/30 text-white">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center neon-glow">
                            <ShoppingCart className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white hidden sm:block">
                            Career<span className="text-accent">Map</span>
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        {categories.map((cat: string) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`text-sm font-medium transition-colors hover:text-accent capitalize ${selectedCategory === cat ? 'text-accent' : 'text-white/60'
                                    }`}
                            >
                                {cat.toLowerCase()}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <Search className="w-5 h-5 text-white/70" />
                        </button>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors relative">
                            <ShoppingCart className="w-5 h-5 text-white/70" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <div className="h-6 w-px bg-white/10 mx-2" />
                        <button className="flex items-center gap-3 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10">
                            <User className="w-4 h-4" />
                            <span className="text-sm font-medium">Demo User</span>
                        </button>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                {/* Hero Section */}
                <section className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-12 rounded-[2.5rem] glass overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 blur-[120px] rounded-full -mr-48 -mt-48" />
                        <div className="relative z-10 max-w-2xl">
                            <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-bold rounded-full mb-4 inline-block">
                                LIVE API CONNECTED
                            </span>
                            <h1 className="text-5xl sm:text-7xl font-bold leading-tight mb-6">
                                Powered by <span className="gradient-text">Supabase</span>
                            </h1>
                            <p className="text-white/60 text-lg mb-8 leading-relaxed">
                                Experience real-time data fetching with a high-performance backend. Every product below is a live record from your Supabase database.
                            </p>
                            <button
                                onClick={fetchData}
                                disabled={loading}
                                className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-2xl transition-all neon-glow flex items-center gap-2 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Refresh Data'}
                            </button>
                        </div>
                    </motion.div>
                </section>

                {/* Product Grid */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Featured Products</h2>
                        <div className="flex gap-2">
                            <span className="text-white/40 text-sm">{filteredProducts.length} items fetched</span>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <Loader2 className="w-10 h-10 text-accent animate-spin" />
                            <p className="text-white/40 animate-pulse">Requesting Supabase API...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((product: Product, index: number) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        index={index}
                                        onAdd={handleAddToCart}
                                    />
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2 grayscale brightness-200">
                        <ShoppingCart className="w-5 h-5" />
                        <span className="font-bold">CareerMap</span>
                    </div>
                    <div className="flex gap-8 text-white/40 text-sm">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Supabase Dashboard</a>
                    </div>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10"><Github className="w-5 h-5" /></a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
