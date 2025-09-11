'use client';

import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Wishlist() {
    const [wishlistItems, setWishlistItems] = useState([
        { 
            id: 1, 
            name: 'TechPro Wireless Headphones', 
            price: 149.99, 
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn3trfoMl82dr0clnZUpdUD2QLlcXDVkir-tRTGZmvO4oyn6DOQfnQt8NDxFs4bqgbm8j9iU7eR44q_4KCQoknMCbw2H7hhENFXaCydICCb5LCXnLVooZH_UW7p11q_suJQI5ScySV9f1IWOucPGI6Mi1YPZStAehWYqjf5vR58Wu_IBzy6Uxtg75Mf-Ob0oHp3LHL31IGL8tZC6Jf5Eoj9CgbmV3xFnLxb-x52C-wbGQ0TwwAUUrT7HDrw3UCnIWztzhZwTHnGyA',
            isWishlisted: true 
        },
        { 
            id: 2, 
            name: 'EcoFit Reusable Water Bottle', 
            price: 24.99, 
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7MeqGntb1Fl6uopjCe-iY8qcV-sLvYMhVYs6t0WLR988EmysahmUdZWL1KJhbTTWod67MfMpAiyFukwDmOLqtMqA580YJcZjIouBoFpCu0vOHf1XxwqysVvL0-bqcXyzBSV2eDLOQ7TeLXZP38DAZu4JSx6X611dBYkLIWV-Ws9IgJ3IDCj1IL_93lFWbB7pCVJE7R-GsxKO20V9i3bhM92wfxKyPev1k1lBn9hiruqt6mWOpUQ0E_PLmsmnG631Vr6rmPlv46js',
            isWishlisted: false 
        },
        { 
            id: 3, 
            name: 'UrbanStyle Backpack', 
            price: 79.99, 
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeuJVXWGKY2jh0vXH18bnaxOtvG6Yd8OcPqIydlCf950SgkzFSScYR7VF5hfOlvUgiYnmc18RNQRZp4-M7RH8Pfyp40_t21Rt704a-rFkVG6lLSZt1EYNEXl6GHs6jLlUuZ2YNkziheGDwg4m59cpvJDrx_bp4FfhqevHXXeAXyXlSYI7ENsRBuTZ28ku3Nve4FBVLS3GBNFB3lfI49ipOi47P9_mErGU0LalqeNY_-hQ10fedx4Ni5-kpstkOB4_TpQdJhfJ9Yf4',
            isWishlisted: true 
        },
        { 
            id: 4, 
            name: 'SmartFit Fitness Tracker', 
            price: 59.99, 
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaV6ZLipTOZQOu5EcJwl_s0FaNm7FE0pMbAmBCYE2JhSepZ95iwmf68Sjfv3-Ol7d-xD_afDO1_Cy93tbzGCaj9n1ApzSc2KQnfPK7wUWRG_qy_ga3j2RdWGgS7BGssQz-EZ2S_Pcitbs4EWASzoqGFnbS89c-SaGTRHs-Jrxp04cMhw0SmSEEaSgcV_p-0H_IuSAACvn5IWlmdl8FZotMxq8VxQsBCecreCCRDg3VzrtelUXognzf55X-3xxPf6VIuGcEjQsxRdA',
            isWishlisted: true 
        }
    ]);

    const handleRemoveFromWishlist = (itemId) => {
        const item = wishlistItems.find(item => item.id === itemId);
        setWishlistItems(items => items.filter(item => item.id !== itemId));
        
        if (item) {
            toast.success(`${item.name} removed from wishlist`, {
                icon: '💔',
                duration: 3000
            });
        }
    };

    const handleAddToCart = (itemId) => {
        const item = wishlistItems.find(item => item.id === itemId);
        
        if (item) {
            // Simulate adding to cart
            toast.promise(
                new Promise((resolve) => setTimeout(resolve, 1000)),
                {
                    loading: `Adding ${item.name} to cart...`,
                    success: `${item.name} added to cart!`,
                    error: 'Failed to add item to cart'
                },
                {
                    success: {
                        icon: '🛒',
                        duration: 3000
                    }
                }
            );
        }
    };

    const handleToggleWishlist = (itemId) => {
        const item = wishlistItems.find(item => item.id === itemId);
        setWishlistItems(items => 
            items.map(item => 
                item.id === itemId 
                    ? { ...item, isWishlisted: !item.isWishlisted }
                    : item
            )
        );
        
        if (item) {
            if (item.isWishlisted) {
                toast.success(`${item.name} removed from wishlist`, {
                    icon: '💔',
                    duration: 2500
                });
            } else {
                toast.success(`${item.name} added to wishlist`, {
                    icon: '❤️',
                    duration: 2500
                });
            }
        }
    };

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

            {wishlistItems.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                    <div className="mx-auto max-w-md">
                        <div className="mx-auto text-gray-400 mb-4 sm:mb-6">
                            <span className="material-symbols-outlined text-[120px] sm:text-[240px]">favorite_border</span>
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
                    {wishlistItems.map((item) => (
                        <div key={item.id} className="group relative flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <div className="absolute top-3 right-3 z-10">
                                <Button
                                    variant="squareGray"
                                    size="square"
                                    onClick={() => handleToggleWishlist(item.id)}
                                    className="bg-white/90 hover:bg-white shadow-sm"
                                >
                                    {item.isWishlisted ? (
                                        <span className="material-symbols-outlined text-red-500" style={{fontVariationSettings: '"FILL" 1'}}>favorite</span>
                                    ) : (
                                        <span className="material-symbols-outlined text-gray-400 hover:text-red-500 transition-colors">favorite_border</span>
                                    )}
                                </Button>
                            </div>

                            {/* Product Image */}
                            <div className="relative aspect-square w-full overflow-hidden bg-gray-100 rounded-md">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={300}
                                    height={300}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Button 
                                        type="button" 
                                        variant="primary" 
                                        size="sm"
                                        onClick={() => handleAddToCart(item.id)}
                                    >
                                        Add to Cart
                                    </Button>
                                    <Button 
                                        type="button" 
                                        variant="squareWhite" 
                                        size="square"
                                    >
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                    </Button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-4 pt-2">
                                <h3 className="text-base font-medium text-slate-800 mb-1">
                                    <Link href={`/products/${item.id}`} className="hover:text-blue-600">
                                        {item.name}
                                    </Link>
                                </h3>
                                <p className="text-base font-semibold text-blue-600">${item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}