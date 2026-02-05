import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../data/types';

interface ProductCardProps {
    product: Product;
    index: number;
    onAdd: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index, onAdd }) => (
    <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ delay: index * 0.05 }}
        className="group"
    >
        <div className="glass rounded-[2rem] p-4 h-full flex flex-col transition-all duration-500 hover:translate-y-[-8px] hover:border-accent/30 group-hover:neon-glow relative overflow-hidden">
            <div className="aspect-square rounded-2xl bg-white/5 mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-full h-full flex items-center justify-center text-white/10">
                    <div className="w-16 h-16 border-2 border-dashed border-white/20 rounded-full animate-pulse flex items-center justify-center text-[10px] font-bold">
                        {product.category.substring(0, 3).toUpperCase()}
                    </div>
                </div>
                <div className="absolute top-4 right-4 capitalize px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-[10px] font-bold border border-white/10">
                    {product.category.toLowerCase()}
                </div>
            </div>

            <div className="px-2 pb-2 flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
                <p className="text-white/40 text-sm line-clamp-2 mb-6 leading-relaxed">
                    {product.description}
                </p>
            </div>

            <div className="px-2 pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                    <span className="text-white/40 text-[10px] uppercase font-bold block mb-1">Price</span>
                    <span className="text-xl font-bold text-accent">₩{product.price.toLocaleString()}</span>
                </div>
                <button
                    onClick={onAdd}
                    className="p-4 bg-white/5 hover:bg-accent text-white rounded-2xl transition-all active:scale-95 group/btn"
                >
                    <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                </button>
            </div>
        </div>
    </motion.div>
);

export default ProductCard;
