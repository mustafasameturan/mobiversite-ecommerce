import Image from "next/image";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ProductCard() {
    const router = useRouter();
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleToggleWishlist = () => {
        setIsWishlisted(!isWishlisted);
        
        if (!isWishlisted) {
            toast.success('TechGear X500 added to wishlist', {
                icon: '❤️',
                duration: 2500
            });
        } else {
            toast.success('TechGear X500 removed from wishlist', {
                icon: '💔',
                duration: 2500
            });
        }
    };

    const handleAddToCart = () => {
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1000)),
            {
                loading: 'Adding TechGear X500 to cart...',
                success: 'TechGear X500 added to cart!',
                error: 'Failed to add item to cart'
            },
            {
                success: {
                    icon: '🛒',
                    duration: 3000
                }
            }
        );
    };

    return (
        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            {/* Heart Button */}
            <div className="absolute top-6 right-6 z-10">
                <Button
                    variant="squareGray"
                    size="square"
                    onClick={handleToggleWishlist}
                    className="bg-white/90 hover:bg-white shadow-sm"
                >
                    {isWishlisted ? (
                        <span className="material-symbols-outlined text-red-500" style={{fontVariationSettings: '"FILL" 1'}}>favorite</span>
                    ) : (
                        <span className="material-symbols-outlined text-gray-400 hover:text-red-500 transition-colors">favorite_border</span>
                    )}
                </Button>
            </div>
            <div className="relative">
                <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcc8ujMDhJtVS2PSmO6agX5eSqdRmiGi5Dj3zp-W0X8tx0eJlbmfB2d0D4RDZ4ZW_b15nSUccJDAnOu_CNsS_5KFZFWMy-nS9lDlthROCbeg-VPXQyMBhqpivPrDKd2n19PCvoPNvTMDzT07_QfDJrPiUvwWjpQ_bZqI7fA75tgk9xrustA6uQHTSKvBSy6R550VtB3lcL3zKCDM71uzr2wQTHFoqQWZOUs75KsDjohys9SsqIBzqPpyyTPc2gOOCjhKsPBvXTcs4"
                    alt="TechGear X500"
                    className="w-full aspect-square object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
                    width="100"
                    height="100"
                />
                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button type="button" variant="primary" size='sm' onClick={handleAddToCart}>Add to Cart</Button>
                    <Button type="button" variant="squareWhite" size="square" onClick={() => router.push('/products/12')}>
                        <span className="material-symbols-outlined text-lg">visibility</span>
                    </Button>
                </div>
            </div>
            <div className="pt-2">
                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500</p>
                <p className="text-blue-600 text-base font-semibold leading-normal">$79.99</p>
            </div>
        </div>
    );
}