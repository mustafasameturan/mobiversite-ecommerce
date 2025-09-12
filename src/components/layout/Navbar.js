"use client"

import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import Link from "@/components/ui/Link";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import NextLink from 'next/link';
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
    
    const router = useRouter();
    const { logout, isAuthenticated } = useAuth();
    const { getItemCount } = useCart();
    const { getWishlistCount } = useWishlist();

    const [selectedProfileOption, setSelectedProfileOption] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const profileOptions = [
        { value: 'orders', label: 'Order History', icon: 'receipt_long' },
        { value: 'settings', label: 'Settings', icon: 'settings' },
        { divider: true },
        { value: 'logout', label: 'Logout', icon: 'logout', danger: true }
    ];

    const handleProfileSelect = async (value) => {
        if (value === 'logout') {
            await logout();
        } else {
            router.push(`/profile?tab=${value}`);
        }
        setTimeout(() => setSelectedProfileOption(''), 100);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    const handleSearchKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch(e);
        }
    };

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-gray-200 bg-white px-10 py-4 backdrop-blur-sm bg-white/95">
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-3 text-slate-800">
                    <span className="material-symbols-outlined text-4xl text-blue-600">store</span>
                    <NextLink href="/">
                        <h2 className="text-slate-800 text-xl font-bold leading-tight tracking-[-0.015em]">Mobiversite</h2>
                    </NextLink>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" variant="muted">Home</Link>
                    <Link href="/products" variant="muted">Products</Link>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="hidden lg:flex">
                    <form onSubmit={handleSearch} className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <span className="material-symbols-outlined pt-1">search</span>
                        </span>
                        <input 
                            className="form-input w-full min-w-0 flex-1 resize-none overflow-hidden rounded-md text-slate-800 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 border-none h-10 placeholder:text-gray-400 pl-10 pr-4 text-sm font-normal leading-normal" 
                            placeholder="Search products..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={handleSearchKeyPress}
                        />
                    </form>
                </div>
                <Button type="button" variant="squareGray" size="square" className="transition-colors relative" onClick={() => router.push('/cart')}>
                    <span className="material-symbols-outlined text-xl">shopping_bag</span>
                    {getItemCount() > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                            {getItemCount()}
                        </span>
                    )}
                </Button>
                {isAuthenticated ? (
                    <>
                        <div className="flex items-center gap-2">
                            <Button type="button" variant="squareGray" size="square" className="transition-colors relative" onClick={() => router.push('/wishlist')}>
                                <span className="material-symbols-outlined text-xl">favorite_border</span>
                                {getWishlistCount() > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                        {getWishlistCount()}
                                    </span>
                                )}
                            </Button>

                        </div>
                        <Dropdown
                            options={profileOptions}
                            selectedValue={selectedProfileOption}
                            onSelect={handleProfileSelect}
                            showIcons={true}
                            menuPosition="right"
                            buttonContent={
                                <div
                                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDS4IEFm2dWHMr5gJEjU5BmKsmMMd-K0X5eHj6OPAQPjIUAUI_DYU5Sm2w1YMmbxMog6MTtMriwIeo-yzHj183hCHxtVz_DnAq6HGwOfrK0cbyZIfswsfQ5q908_KRz7sGjHiVXK7D711XswPi8jg_nHJDeCBFspl1tfpnwRbrzSQafw_UtK3oC8ClNwPVj7TUq3vq5VHwcRqRFc6UhTzAYKTKFsE3NNeFdGynQ6F3TD_dnHrkw3xM81MeJB5TlGcl-tBKTYWt6nrw")' }}
                                />
                            }
                        />
                    </>
                ) : (
                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="primary"
                            size="small"
                            onClick={() => router.push('/auth/login')}
                        >
                            Login
                        </Button>
                    </div>
                )}
            </div>
        </header>
    );
}