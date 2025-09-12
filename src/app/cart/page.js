'use client';

import CheckoutModal from '@/components/checkout/CheckoutModal';
import Button from '@/components/ui/Button';
import QuantityInput from '@/components/ui/QuantityInput';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Lottie from 'lottie-react';
import shoppingAnimation from '@/../../public/animations/shopping.json';

export default function Cart() {

    const { items, updateQuantity, removeItem, getTotalPrice } = useCart();
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

    const handleQuantityChange = (itemId, newQuantity) => {
        const item = items.find(item => item.id === itemId);
        updateQuantity(itemId, newQuantity);

        if (item) {
            toast.success(`Updated quantity for ${item.title}`, {
                icon: '🛒',
                duration: 2000
            });
        }
    };

    const handleRemoveItem = (itemId) => {
        const item = items.find(item => item.id === itemId);
        removeItem(itemId);

        if (item) {
            toast.success(`${item.title} removed from cart`, {
                icon: '🗑️',
                duration: 3000
            });
        }
    };

    const handleCheckout = () => {
        if (!isAuthenticated) {
            toast.error('Please login to proceed with checkout');
            router.push('/auth/login?returnUrl=/cart');
            return;
        }

        setIsCheckoutModalOpen(true);
    };

    const subtotal = getTotalPrice();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-0">
            <div className="mb-6 sm:mb-8">
                <p className="text-sm text-gray-500">
                    <Link className="hover:text-blue-600" href="/products">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-slate-900">Shopping Cart</span>
                </p>
                <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Shopping Cart</h1>
            </div>
            {items.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                    <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 sm:mb-6 w-48 h-48 sm:w-64 sm:h-64">
                            <Lottie animationData={shoppingAnimation} loop={true} />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
                        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 px-4">
                            Looks like you haven&apos;t added anything to your cart yet. Start shopping to fill it up!
                        </p>
                        <Link href="/products">
                            <Button variant="primary" size="lg" className="font-semibold">
                                Continue Shopping
                            </Button>
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 lg:gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white shadow-sm">
                            {items.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row sm:items-start justify-between p-4 sm:p-6 gap-4">
                                    <div className="flex items-start gap-3 sm:gap-6 flex-1 min-w-0">
                                        <div className="rounded-lg size-16 sm:size-20 overflow-hidden flex-shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                width={80}
                                                height={80}
                                                sizes="(max-width: 640px) 64px, 80px"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm sm:text-base font-medium text-slate-900 line-clamp-2 leading-tight" title={item.title}>{item.title}</p>
                                            <p className="text-sm text-gray-500 mt-1">${item.price}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 flex-shrink-0">
                                        <div className="flex items-center gap-2">
                                            <QuantityInput
                                                value={item.quantity}
                                                onChange={(newQuantity) => handleQuantityChange(item.id, newQuantity)}
                                                min={1}
                                                max={10}
                                                className="scale-75 sm:scale-100"
                                            />
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="text-gray-500 hover:text-red-600 border-none bg-transparent hover:bg-red-50 flex-shrink-0"
                                        >
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
                            <h2 className="text-base sm:text-lg font-bold text-slate-900">Order Summary</h2>
                            <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
                                <div className="flex justify-between">
                                    <p className="text-sm text-gray-600">Subtotal</p>
                                    <p className="text-sm font-medium text-slate-900">${subtotal.toFixed(2)}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-sm text-gray-600">Shipping</p>
                                    <p className="text-sm font-medium text-slate-900">Free</p>
                                </div>
                                <div className="mt-4 border-t border-gray-200 pt-4">
                                    <div className="flex justify-between">
                                        <p className="text-base font-bold text-slate-900">Total</p>
                                        <p className="text-base font-bold text-slate-900">${subtotal.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                            <Button
                                variant="primary"
                                size="lg"
                                className="mt-4 sm:mt-6 w-full font-bold text-sm sm:text-base"
                                onClick={handleCheckout}
                            >
                                Proceed to Checkout
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={() => setIsCheckoutModalOpen(false)}
                cartItems={items}
                totalAmount={subtotal}
            />
        </div>
    );
}