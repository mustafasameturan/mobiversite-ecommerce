'use client';

import Button from '@/components/ui/Button';
import QuantityInput from '@/components/ui/QuantityInput';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import { handleGetProductById } from '../client-actions';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetail({ params }) {

    const router = useRouter();
    const resolvedParams = use(params);
    const { toggleWishlist, isProductInWishlist } = useWishlist();
    const { addItem } = useCart();

    const [quantity, setQuantity] = useState(1);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            if (resolvedParams.id) {
                setLoading(true);
                const result = await handleGetProductById(resolvedParams.id);
                if (result.success) {
                    setProduct(result.product);
                } else {
                    router.push('/products');
                }
                setLoading(false);
            }
        };

        fetchProduct();
    }, [resolvedParams.id, router]);

    const handleToggleWishlist = async () => {
        if (product) {
            await toggleWishlist(product);
        }
    };

    const handleAddToCart = () => {
        if (product) {
            toast.promise(
                new Promise((resolve) => {
                    setTimeout(() => {
                        for (let i = 0; i < quantity; i++) {
                            addItem(product);
                        }
                        resolve();
                    }, 1000);
                }),
                {
                    loading: `Adding ${product.title} to cart...`,
                    success: `${quantity > 1 ? `${quantity}x ` : ''}${product.title} added to cart!`,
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

    const handleQuantityChange = (newQuantity) => {
        setQuantity(newQuantity);
    };

    if (loading) {
        return (
            <div className="animate-pulse">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-gray-200 aspect-[4/3] rounded-lg"></div>
                    <div className="space-y-4">
                        <div className="bg-gray-200 h-4 rounded w-1/4"></div>
                        <div className="bg-gray-200 h-8 rounded w-3/4"></div>
                        <div className="bg-gray-200 h-6 rounded w-1/3"></div>
                        <div className="bg-gray-200 h-20 rounded"></div>
                        <div className="bg-gray-200 h-12 rounded w-1/2"></div>
                        <div className="flex gap-3">
                            <div className="bg-gray-200 h-12 rounded flex-1"></div>
                            <div className="bg-gray-200 h-12 rounded w-48"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Product not found.</p>
            </div>
        );
    }

    const isWishlisted = isProductInWishlist(product.id);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-0">
            <div className="mb-6 sm:mb-8">
                <p className="text-sm text-gray-500">
                    <Link className="hover:text-blue-600" href="/products">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-slate-900">Product Detail</span>
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="relative w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
                    <div className="relative w-full aspect-square">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-contain p-4"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    <div>
                        <p className="text-sm font-medium text-gray-500 capitalize">{product.category}</p>
                        <h2 className="text-4xl font-bold text-gray-900 mt-1">{product.title}</h2>
                        <p className="text-3xl font-semibold text-gray-800 mt-4">${product.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-yellow-400">star</span>
                                <span className="text-gray-600">{product.rating?.rate || 0}</span>
                            </div>
                            <span className="text-gray-400">({product.rating?.count || 0} reviews)</span>
                        </div>
                    </div>
                    <p className="text-base text-gray-600">
                        {product.description}
                    </p>
                    <QuantityInput
                        value={quantity}
                        onChange={handleQuantityChange}
                        min={1}
                        max={10}
                    />
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={handleAddToCart}
                            className="flex-1 flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">add_shopping_cart</span>
                            Add to Cart
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={handleToggleWishlist}
                            className={`flex items-center justify-center gap-2 font-semibold shadow-sm transition-colors ${isWishlisted
                                    ? 'border-red-500 text-red-500 hover:bg-red-50'
                                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {isWishlisted ? (
                                <>
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>favorite</span>
                                    Remove from Wishlist
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">favorite_border</span>
                                    Add to Wishlist
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}