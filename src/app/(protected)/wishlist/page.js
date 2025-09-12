'use client';

import ProductCard from '@/components/products/ProductCard';
import Button from '@/components/ui/Button';
import { useWishlist } from '@/contexts/WishlistContext';
import Link from 'next/link';
import Lottie from 'lottie-react';
import shoppingAnimation from '@/../../public/animations/shopping.json';

export default function Wishlist() {

    const { getWishlistProducts, loading } = useWishlist();
    const wishlistProducts = getWishlistProducts();

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-0">
                <div className="mb-6 sm:mb-8">
                    <div className="bg-gray-200 h-4 rounded w-32 mb-2 animate-pulse"></div>
                    <div className="bg-gray-200 h-10 rounded w-64 animate-pulse"></div>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:gap-x-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div key={index} className="animate-pulse">
                            <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                            <div className="bg-gray-200 h-4 rounded mb-2"></div>
                            <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-0">
            <div className="mb-6 sm:mb-8">
                <p className="text-sm text-gray-500">
                    <Link className="hover:text-blue-600" href="/products">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-slate-900">Wishlist</span>
                </p>
                <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">My Wishlist</h1>
            </div>

            {wishlistProducts.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                    <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 sm:mb-6 w-48 h-48 sm:w-64 sm:h-64">
                            <Lottie animationData={shoppingAnimation} loop={true} />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Your wishlist is empty</h2>
                        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 px-4">
                            Save items you love by clicking the heart icon. They&apos;ll appear here for easy access later!
                        </p>
                        <Link href="/products">
                            <Button variant="primary" size="lg" className="font-semibold">
                                Start Shopping
                            </Button>
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:gap-x-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {wishlistProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}