'use client';

import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import QuantityInput from '@/components/ui/QuantityInput';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Cart() {
    const [cartItems, setCartItems] = useState([
        { id: 1, name: 'Classic White T-Shirt', price: 49.99, quantity: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2uGLfL9d8SH5Z7RFV2nLagbeEkY_2xTUyT6FqzOK510H78SMCwc60t2HIzFJQrNoIRchEhHwbMy8q7kumsthjP4AbcTydU-BG5oZbUXL09BQN3P2FcEHWrtslACimtfV5Mn-92QfhbLoAD86iV7xr1sbx6Y4tS14O2h6KnleMQBt1VD8MZmnEeUbF0u7BVOTOihyuXTmU9S_bvM3wzPmnvqBQBk8rbbeULhuhn2OIjx2kTApBx9bFOE7lqd_Y-PK40GQrBAQmqtw' },
        { id: 2, name: 'Slim Fit Jeans', price: 79.99, quantity: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArz7lQcnJhCgo00PQ2WrfchNRXiLnBd2HXY7D17GbT8EHf5vVm331uXsUSQcSaQAk7QILkYbGLpPLsY9_dUZIXct5NqSSi53km79V3cfJ-7wYYkaBs8PMsgMRKcnDRjcZ4_FMKD0Gm-gUKARsHAtN4b3pTfP7ZyN39Y9o1dTc4tpkbB75oED5M5e7Gpe24EQdBTPxY1pZ1rZiJ-X8aisc_S6agR_Iwz3Fnhpj3vUEx2cHBlor-XDiv1YO_gNF5nnG6RjjX1VaS7X4' },
        { id: 3, name: 'Basic Black Socks', price: 29.99, quantity: 2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwk1Uz7mMx7bDtfbM8ZfrLx1w2cbUf8gF-6yo5cCboC5hWVfHICJXYL5CTPHucXFvf6LeXn7gC8j5fLro5Ah1n_sbgU55iFmUlt8muXbG-8mgHU9Rd8oLVLDGyHXfb38EyIKBwnD1d3OhF3VPNkC8ESBlMoSYzD_SW5y2hcDOtTPqPd5g5JL6rppW884H61VxtzOUhX8Z27gfoCUWykfJTiwYxAuf9R2OKjx0P72VxCCOJA1OXnkYP6zNpD9AP1XgUuwZbOIMzcHc' }
    ]);

    const handleQuantityChange = (itemId, newQuantity) => {
        setCartItems(items => 
            items.map(item => 
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            )
        );
        
        const item = cartItems.find(item => item.id === itemId);
        if (item) {
            toast.success(`Updated quantity for ${item.name}`, {
                icon: '🛒',
                duration: 2000
            });
        }
    };

    const handleRemoveItem = (itemId) => {
        const item = cartItems.find(item => item.id === itemId);
        setCartItems(items => items.filter(item => item.id !== itemId));
        
        if (item) {
            toast.success(`${item.name} removed from cart`, {
                icon: '🗑️',
                duration: 3000
            });
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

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
            {cartItems.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                    <div className="mx-auto max-w-md">
                        <div className="mx-auto text-gray-400 mb-4 sm:mb-6">
                            <span className="material-symbols-outlined text-[120px] sm:text-[240px]">shopping_cart</span>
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
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 gap-4">
                                    <div className="flex items-center gap-3 sm:gap-6">
                                        <div className="rounded-lg size-16 sm:size-20 overflow-hidden flex-shrink-0">
                                            <Image 
                                                src={item.image}
                                                alt={item.name}
                                                width={80}
                                                height={80}
                                                sizes="(max-width: 640px) 64px, 80px"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm sm:text-base font-medium text-slate-900 truncate">{item.name}</p>
                                            <p className="text-sm text-gray-500">${item.price}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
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
                        >
                            Proceed to Checkout
                        </Button>
                    </div>
                </div>
            </div>
            )}
        </div>


    );
}