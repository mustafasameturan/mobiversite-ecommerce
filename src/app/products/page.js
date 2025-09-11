'use client';

import ColorFilter from '@/components/products/ColorFilter';
import PriceRange from '@/components/products/PriceRange';
import ProductCard from '@/components/products/ProductCard';
import SizeFilter from '@/components/products/SizeFilter';
import Button from '@/components/ui/Button';
import Dropdown from '@/components/ui/Dropdown';
import Link from 'next/link';
import { useState } from 'react';

const Products = () => {

    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedSort, setSelectedSort] = useState('Most Popular');
    const [priceRange, setPriceRange] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    const categoryOptions = [
        { value: 'All Categories', label: 'All Categories' },
        { value: 'Smartphones', label: 'Smartphones' },
        { value: 'Laptops', label: 'Laptops' },
        { value: 'Accessories', label: 'Accessories' }
    ];

    const sortOptions = [
        { value: 'Most Popular', label: 'Most Popular' },
        { value: 'Newest', label: 'Newest' },
        { value: 'Price: Low to High', label: 'Price: Low to High' },
        { value: 'Price: High to Low', label: 'Price: High to Low' }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
                <h3 className="text-slate-800 text-xl font-bold leading-tight tracking-tight mb-6">Filters</h3>
                <div className="space-y-6">
                    <Dropdown
                        label="Category"
                        options={categoryOptions}
                        selectedValue={selectedCategory}
                        onSelect={setSelectedCategory}
                        htmlFor="category"
                    />
                    <PriceRange
                        min={0}
                        max={1000}
                        value={priceRange}
                        onChange={setPriceRange}
                        htmlFor="price"
                    />
                    <SizeFilter
                        sizes={['S', 'M', 'L', 'XL']}
                        selectedSize={selectedSize}
                        onSizeChange={setSelectedSize}
                        htmlFor="size"
                    />
                    <ColorFilter
                        selectedColor={selectedColor}
                        onColorChange={setSelectedColor}
                        htmlFor="color"
                    />
                    <Button variant="primary" size="full">
                        Apply Filters
                    </Button>
                </div>
            </aside>
            <div className="lg:col-span-3">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <h1 className="text-slate-800 tracking-tight text-3xl font-bold leading-tight">All Products</h1>
                    <div className="flex items-center gap-4">
                        <Dropdown
                            label="Sort By:"
                            options={sortOptions}
                            selectedValue={selectedSort}
                            onSelect={setSelectedSort}
                            htmlFor="sort-by"
                            compact={true}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                    <ProductCard />
                </div>
                <div className="flex items-center justify-center p-8">
                    <nav aria-label="Pagination" className="flex items-center gap-2">
                        <Link className="flex h-10 w-10 items-center justify-center rounded-md text-slate-500 hover:bg-gray-200 transition-colors" href="#">
                            <span className="material-symbols-outlined"> chevron_left </span>
                        </Link>
                        <Link aria-current="page" className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-bold bg-blue-600 text-white" href="#">1</Link>
                        <Link className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium text-slate-600 hover:bg-gray-200 transition-colors" href="#">2</Link>
                        <Link className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium text-slate-600 hover:bg-gray-200 transition-colors" href="#">3</Link>
                        <span className="text-slate-500">...</span>
                        <Link className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium text-slate-600 hover:bg-gray-200 transition-colors" href="#">8</Link>
                        <Link className="flex h-10 w-10 items-center justify-center rounded-md text-slate-500 hover:bg-gray-200 transition-colors" href="#">
                            <span className="material-symbols-outlined"> chevron_right </span>
                        </Link>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default Products;