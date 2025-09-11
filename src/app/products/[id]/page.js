'use client';

import Image from 'next/image';
import Button from '@/components/ui/Button';
import QuantityInput from '@/components/ui/QuantityInput';
import { useState } from 'react';

export default function ProductDetail({ params }) {
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleToggleWishlist = () => {
        setIsWishlisted(!isWishlisted);
    };

    const handleQuantityChange = (newQuantity) => {
        setQuantity(newQuantity);
    };

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="w-full h-auto aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-lg overflow-hidden shadow-sm">
                    <Image 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPCbs5TtGRuM80FCo43anTRy72xKo92VEa_O9xGxbqQrx_rchCXOo3-iWWqtBI2IryRPoLyS91SuFYQEbxULPQn2PUkUCQc8ot3fFJe5Pw5yRTLLpEo6Ju1cEECk54h3zWi651vEizeJhLLk0jRaRzDlFUEmO2Oj9YUdgNaCGuNRGBr13C3NG_IJ4rhuVq-cfwzCuFqwIaBl0eAag0Cn5ZS8tcjUW1mRTEVTY72cp4SZIfOQNXrjH7w2PiZS63CTpV8e_RdItE7Gc"
                        alt="TechPro X500 Smartphone"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover"
                    />
                </div>                    
                <div className="flex flex-col gap-6">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Smartphones</p>
                        <h1 className="text-4xl font-bold text-gray-900 mt-1">TechPro X500 Smartphone</h1>
                        <p className="text-3xl font-semibold text-gray-800 mt-4">$599</p>
                    </div>
                    <p className="text-base text-gray-600">
                        Experience the future with the TechPro X500. Featuring a stunning display, powerful processor, and advanced camera system, this smartphone redefines mobile
                        technology. Available in Midnight Black and Arctic White.
                    </p>
                    <QuantityInput
                        value={quantity}
                        onChange={handleQuantityChange}
                        min={1}
                        max={10}
                        label="Quantity:"
                    />
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button 
                            variant="primary" 
                            size="lg" 
                            className="flex-1 flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">add_shopping_cart</span>
                            Add to Cart
                        </Button>
                        <Button 
                            variant="outline" 
                            size="lg" 
                            onClick={handleToggleWishlist}
                            className={`flex items-center justify-center gap-2 font-semibold shadow-sm transition-colors ${
                                isWishlisted 
                                    ? 'border-red-500 text-red-500 hover:bg-red-50' 
                                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {isWishlisted ? (
                                <>
                                    <span className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>favorite</span>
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
        </>
    );
}