"use client"

import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import Link from "@/components/ui/Link";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import Image from "next/image";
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
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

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

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setIsMobileSearchOpen(false);
    };

    const toggleMobileSearch = () => {
        setIsMobileSearchOpen(!isMobileSearchOpen);
        setIsMobileMenuOpen(false);
    };

    const closeMobileMenus = () => {
        setIsMobileMenuOpen(false);
        setIsMobileSearchOpen(false);
    };

    return (
        <>
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-gray-200 bg-white px-4 md:px-10 py-4 backdrop-blur-sm bg-white/95">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-3 text-slate-800">
                        <Image src="/images/logo.png" alt="Mobiversite" width={40} height={40} />
                        <NextLink href="/" onClick={closeMobileMenus}>
                            <h2 className="text-slate-800 text-lg md:text-xl font-bold leading-tight tracking-[-0.015em]">Mobiversite</h2>
                        </NextLink>
                    </div>
                </div>
                
                <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
                    <Link href="/" variant="muted">Home</Link>
                    <Link href="/products" variant="muted">Products</Link>
                </div>
                
                <div className="flex items-center gap-2 md:gap-4">
                    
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

                    
                    <Button 
                        type="button" 
                        variant="squareGray" 
                        size="square" 
                        className="lg:hidden transition-colors" 
                        onClick={toggleMobileSearch}
                    >
                        <span className="material-symbols-outlined text-xl">search</span>
                    </Button>

                    
                    <Button type="button" variant="squareGray" size="square" className="transition-colors relative" onClick={() => { router.push('/cart'); closeMobileMenus(); }}>
                        <span className="material-symbols-outlined text-xl">shopping_bag</span>
                        {getItemCount() > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                                {getItemCount()}
                            </span>
                        )}
                    </Button>
                    
                    {isAuthenticated ? (
                        <>
                            <Button type="button" variant="squareGray" size="square" className="hidden sm:flex transition-colors relative" onClick={() => { router.push('/wishlist'); closeMobileMenus(); }}>
                                <span className="material-symbols-outlined text-xl">favorite_border</span>
                                {getWishlistCount() > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                        {getWishlistCount()}
                                    </span>
                                )}
                            </Button>

                            <div className="hidden md:block">
                                <Dropdown
                                    options={profileOptions}
                                    selectedValue={selectedProfileOption}
                                    onSelect={handleProfileSelect}
                                    showIcons={true}
                                    menuPosition="right"
                                    buttonContent={
                                        <div className="size-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all shadow-sm">
                                            <span className="material-symbols-outlined text-white text-lg">person</span>
                                        </div>
                                    }
                                />
                            </div>

                            <Button 
                                type="button" 
                                variant="squareGray" 
                                size="square" 
                                className="md:hidden transition-colors" 
                                onClick={toggleMobileMenu}
                            >
                                <span className="material-symbols-outlined text-xl">
                                    {isMobileMenuOpen ? 'close' : 'menu'}
                                </span>
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                type="button"
                                variant="primary"
                                size="small"
                                className="hidden md:flex"
                                onClick={() => router.push('/auth/login')}
                            >
                                Login
                            </Button>

                            <Button 
                                type="button" 
                                variant="squareGray" 
                                size="square" 
                                className="md:hidden transition-colors" 
                                onClick={toggleMobileMenu}
                            >
                                <span className="material-symbols-outlined text-xl">
                                    {isMobileMenuOpen ? 'close' : 'menu'}
                                </span>
                            </Button>
                        </>
                    )}
                </div>
            </header>

            {isMobileSearchOpen && (
                <div className="lg:hidden fixed top-[73px] left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 py-3">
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
                            autoFocus
                        />
                    </form>
                </div>
            )}

            {isMobileMenuOpen && (
                <div className="md:hidden fixed top-[73px] left-0 right-0 bottom-0 z-40 bg-white border-t border-gray-200">
                    <div className="flex flex-col p-4 space-y-4">
                        <div className="pb-4 border-b border-gray-200">
                            <div className="flex gap-2">
                                <Link 
                                    href="/" 
                                    variant="muted" 
                                    className="block py-3 text-lg hover:bg-gray-50 rounded-md px-3 -mx-3 transition-colors"
                                    onClick={closeMobileMenus}
                                >
                                    Home
                                </Link>
                                <Link 
                                    href="/products" 
                                    variant="muted" 
                                    className="block py-3 text-lg hover:bg-gray-50 rounded-md px-3 -mx-3 transition-colors"
                                    onClick={closeMobileMenus}
                                >
                                    Products
                                </Link>
                            </div>
                        </div>

                        {isAuthenticated ? (
                            <div className="space-y-1">
                                <div className="sm:hidden">
                                    <button
                                        className="flex items-center gap-3 w-full py-4 text-left text-slate-800 hover:text-blue-600 hover:bg-gray-50 rounded-md px-3 -mx-3 transition-colors"
                                        onClick={() => { router.push('/wishlist'); closeMobileMenus(); }}
                                    >
                                        <span className="material-symbols-outlined">favorite_border</span>
                                        <span>Wishlist</span>
                                        {getWishlistCount() > 0 && (
                                            <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                                                {getWishlistCount()}
                                            </span>
                                        )}
                                    </button>
                                </div>
                                        
                                <button
                                    className="flex items-center gap-3 w-full py-4 text-left text-slate-800 hover:text-blue-600 hover:bg-gray-50 rounded-md px-3 -mx-3 transition-colors"
                                    onClick={() => { router.push('/profile?tab=orders'); closeMobileMenus(); }}
                                >
                                    <span className="material-symbols-outlined">receipt_long</span>
                                    <span>Order History</span>
                                </button>
                                
                                <button
                                    className="flex items-center gap-3 w-full py-4 text-left text-slate-800 hover:text-blue-600 hover:bg-gray-50 rounded-md px-3 -mx-3 transition-colors"
                                    onClick={() => { router.push('/profile?tab=settings'); closeMobileMenus(); }}
                                >
                                    <span className="material-symbols-outlined">settings</span>
                                    <span>Settings</span>
                                </button>

                                <div className="border-t border-gray-200 pt-3 mt-3">
                                    <button
                                        className="flex items-center gap-3 w-full py-4 text-left text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md px-3 -mx-3 transition-colors"
                                        onClick={async () => { await logout(); closeMobileMenus(); }}
                                    >
                                        <span className="material-symbols-outlined">logout</span>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="pt-4">
                                <Button
                                    type="button"
                                    variant="primary"
                                    size="full"
                                    onClick={() => { router.push('/auth/login'); closeMobileMenus(); }}
                                >
                                    Login
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {(isMobileMenuOpen || isMobileSearchOpen) && (
                <div 
                    className="md:hidden fixed inset-0 bg-opacity-50 z-30"
                    onClick={closeMobileMenus}
                />
            )}
        </>
    );
}