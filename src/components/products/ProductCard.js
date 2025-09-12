import Button from "@/components/ui/Button";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {

    const router = useRouter();
    const { addItem } = useCart();
    const { toggleWishlist, isProductInWishlist } = useWishlist();

    if (!product) {
        return null;
    }

    const isWishlisted = isProductInWishlist(product.id);

    const handleToggleWishlist = async () => {
        await toggleWishlist(product);
    };

    const handleAddToCart = () => {
        toast.promise(
            new Promise((resolve) => {
                setTimeout(() => {
                    addItem(product);
                    resolve();
                }, 1000);
            }),
            {
                loading: `Adding ${product.title} to cart...`,
                success: `${product.title} added to cart!`,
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
            <div className="absolute top-6 right-6 z-10">
                <Button
                    variant="squareGray"
                    size="square"
                    onClick={handleToggleWishlist}
                    className="bg-white/90 hover:bg-white shadow-sm"
                >
                    {isWishlisted ? (
                        <span className="material-symbols-outlined text-red-500" style={{ fontVariationSettings: '"FILL" 1' }}>favorite</span>
                    ) : (
                        <span className="material-symbols-outlined text-gray-400 hover:text-red-500 transition-colors">favorite_border</span>
                    )}
                </Button>
            </div>
            <div className="relative">
                <Image
                    src={product.image}
                    alt={product.title}
                    className="w-full aspect-square object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
                    width="300"
                    height="300"
                />
                <div className="hidden md:block absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                <div className="hidden md:flex absolute inset-0 items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button type="button" variant="primary" size='sm' onClick={handleAddToCart}>Add to Cart</Button>
                    <Button type="button" variant="squareWhite" size="square" onClick={() => router.push(`/products/${product.id}`)}>
                        <span className="material-symbols-outlined text-lg">visibility</span>
                    </Button>
                </div>
            </div>
            <div className="md:hidden flex gap-2 mt-2">
                <Button type="button" variant="primary" size='sm' onClick={handleAddToCart}>Add to Cart</Button>
                <Button type="button" variant="squareGray" size="square" onClick={() => router.push(`/products/${product.id}`)}>
                    <span className="material-symbols-outlined text-lg">visibility</span>
                </Button>
            </div>
            <div className="pt-2">
                <p className="text-slate-800 text-base font-medium leading-normal truncate" title={product.title}>
                    {product.title}
                </p>
                <p className="text-blue-600 text-base font-semibold leading-normal">
                    ${product.price}
                </p>
                <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                        <span className="text-gray-600 text-sm">{product.rating?.rate || 0}</span>
                    </div>
                    <span className="text-gray-400 text-sm">({product.rating?.count || 0})</span>
                </div>
            </div>
        </div>
    );
}