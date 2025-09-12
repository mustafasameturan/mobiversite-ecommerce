'use client';

import ColorFilter from '@/components/products/ColorFilter';
import PriceRange from '@/components/products/PriceRange';
import ProductCard from '@/components/products/ProductCard';
import SizeFilter from '@/components/products/SizeFilter';
import Button from '@/components/ui/Button';
import Dropdown from '@/components/ui/Dropdown';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { handleGetProducts, handleSearchProducts } from './client-actions';

const Products = () => {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('search');

    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedSort, setSelectedSort] = useState('Most Popular');
    const [priceRange, setPriceRange] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [availableSizes, setAvailableSizes] = useState([]);
    const [filtersLoaded, setFiltersLoaded] = useState(false);

    const categoryOptions = [
        { value: 'All Categories', label: 'All Categories' },
        { value: 'Men\'s Clothing', label: 'Men\'s Clothing' },
        { value: 'Women\'s Clothing', label: 'Women\'s Clothing' },
        { value: 'Electronics', label: 'Electronics' },
        { value: 'Jewelery', label: 'Jewelery' }
    ];

    const sortOptions = [
        { value: 'Most Popular', label: 'Most Popular' },
        { value: 'Newest', label: 'Newest' },
        { value: 'Price: Low to High', label: 'Price: Low to High' },
        { value: 'Price: High to Low', label: 'Price: High to Low' }
    ];

    const fetchProducts = async () => {
        setLoading(true);
        const filters = {
            category: selectedCategory,
            sort: selectedSort,
            priceRange: priceRange > 0 ? priceRange : null,
            selectedSize: selectedSize,
            selectedColor: selectedColor
        };
        
        let result;
        if (searchQuery) {
            result = await handleSearchProducts(searchQuery, filters);
        } else {
            result = await handleGetProducts(filters);
        }
        
        if (result.success) {
            setProducts(result.products);
        }
        setLoading(false);
    };

    const fetchAvailableOptions = async () => {
        const baseFilters = {
            category: selectedCategory,
            sort: selectedSort
        };
        
        const result = await handleGetProducts(baseFilters);
        if (result.success) {
            const allSizes = [...new Set(result.products.flatMap(p => p.sizes || []))];
            setAvailableSizes(allSizes);
        }
    };

    const applyFilters = () => {
        fetchProducts();
    };

    const saveFiltersToStorage = (filters) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('productFilters', JSON.stringify(filters));
        }
    };

    const loadFiltersFromStorage = () => {
        if (typeof window !== 'undefined') {
            const savedFilters = localStorage.getItem('productFilters');
            if (savedFilters) {
                const filters = JSON.parse(savedFilters);
                setSelectedCategory(filters.category || 'All Categories');
                setSelectedSort(filters.sort || 'Most Popular');
                setPriceRange(filters.priceRange || 0);
                setSelectedSize(filters.size || null);
                setSelectedColor(filters.color || null);
            }
        }
        setFiltersLoaded(true);
    };

    const clearFilters = () => {
        setSelectedCategory('All Categories');
        setSelectedSort('Most Popular');
        setPriceRange(0);
        setSelectedSize(null);
        setSelectedColor(null);
        if (typeof window !== 'undefined') {
            localStorage.removeItem('productFilters');
        }
    };

    const hasActiveFilters = () => {
        return selectedCategory !== 'All Categories' ||
               selectedSort !== 'Most Popular' ||
               priceRange > 0 ||
               selectedSize !== null ||
               selectedColor !== null;
    };

    const getPageTitle = () => {
        if (searchQuery) {
            return `Search results for "${searchQuery}"`;
        }
        
        if (hasActiveFilters()) {
            let title = 'Filtered Products';
            if (selectedCategory !== 'All Categories') {
                title = selectedCategory;
            }
            return title;
        }
        
        return 'All Products';
    };

    useEffect(() => {
        loadFiltersFromStorage();
    }, []);

    useEffect(() => {
        if (filtersLoaded) {
            fetchProducts();
            fetchAvailableOptions();
            
            if (!searchQuery) {
                const filters = {
                    category: selectedCategory,
                    sort: selectedSort,
                    priceRange: priceRange,
                    size: selectedSize,
                    color: selectedColor
                };
                saveFiltersToStorage(filters);
            }
        }
    }, [selectedCategory, selectedSort, filtersLoaded, searchQuery]);

    useEffect(() => {
        if (filtersLoaded) {
            fetchProducts();
            
            const filters = {
                category: selectedCategory,
                sort: selectedSort,
                priceRange: priceRange,
                size: selectedSize,
                color: selectedColor
            };
            saveFiltersToStorage(filters);
        }
    }, [selectedSize, selectedColor, filtersLoaded]);

    useEffect(() => {
        if (filtersLoaded) {
            const timer = setTimeout(() => {
                fetchProducts();
                
                const filters = {
                    category: selectedCategory,
                    sort: selectedSort,
                    priceRange: priceRange,
                    size: selectedSize,
                    color: selectedColor
                };
                saveFiltersToStorage(filters);
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [priceRange, filtersLoaded]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm 
                           lg:sticky lg:top-24 lg:h-fit lg:max-h-[calc(100vh-6rem)] 
                           h-96 max-h-96 overflow-y-auto
                           lg:overflow-y-visible lg:overflow-x-hidden">
                <h3 className="text-slate-800 text-xl font-bold leading-tight tracking-tight mb-6">Filters</h3>
                <div className="space-y-4">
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
                        sizes={availableSizes}
                        selectedSize={selectedSize}
                        onSizeChange={setSelectedSize}
                        htmlFor="size"
                    />
                    <ColorFilter
                        selectedColor={selectedColor}
                        onColorChange={setSelectedColor}
                        htmlFor="color"
                    />
                    <div className="flex flex-col">   
                    <Button variant="primary" size="full" onClick={applyFilters}>
                        Apply Filters
                    </Button>
                    {hasActiveFilters() && (
                        <div className="text-center">
                            <Button 
                                variant="link" 
                                onClick={clearFilters}
                            >
                                Clear All Filters
                            </Button>
                        </div>
                    )}
                    </div>
                </div>
            </aside>
            <div className="lg:col-span-3">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <h1 className="text-slate-800 tracking-tight text-3xl font-bold leading-tight">
                        {getPageTitle()}
                    </h1>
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
                    {loading ? (
                        Array.from({ length: 9 }).map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                                <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                            </div>
                        ))
                    ) : products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                        </div>
                    )}
                </div>            
            </div>
        </div>
    );
};

export default Products;