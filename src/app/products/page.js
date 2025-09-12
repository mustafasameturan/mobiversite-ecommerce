'use client';

import ColorFilter from '@/components/products/ColorFilter';
import PriceRange from '@/components/products/PriceRange';
import ProductCard from '@/components/products/ProductCard';
import SizeFilter from '@/components/products/SizeFilter';
import Button from '@/components/ui/Button';
import Dropdown from '@/components/ui/Dropdown';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { handleGetProductsPaginated, handleSearchProductsPaginated, handleGetSizes } from './client-actions';

const Products = () => {

    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('search');

    const observer = useRef();

    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedSort, setSelectedSort] = useState('Most Popular');
    const [priceRange, setPriceRange] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [availableSizes, setAvailableSizes] = useState([]);
    const [filtersLoaded, setFiltersLoaded] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [totalProducts, setTotalProducts] = useState(0);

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

    const fetchProducts = useCallback(async (page = 1, resetProducts = true) => {
        if (resetProducts) {
            setLoading(true);
            setProducts([]);
            setCurrentPage(1);
            setHasMore(true);
        } else {
            setLoadingMore(true);
        }
        
        const filters = {
            category: selectedCategory,
            sort: selectedSort,
            priceRange: priceRange > 0 ? priceRange : null,
            selectedSize: selectedSize,
            selectedColor: selectedColor
        };

        let result;
        if (searchQuery) {
            result = await handleSearchProductsPaginated(searchQuery, page, 10, filters);
        } else {
            result = await handleGetProductsPaginated(page, 9, filters);
        }
        
        if (result.success) {
            if (resetProducts) {
                setProducts(result.products);
                setCurrentPage(page);
            } else {
                setProducts(prev => {
                    const existingIds = new Set(prev.map(p => p.id));
                    const newProducts = result.products.filter(p => !existingIds.has(p.id));
                    return [...prev, ...newProducts];
                });
                setCurrentPage(page);
            }
            
            if (result.pagination) {
                setHasMore(result.pagination.hasMore);
                setTotalProducts(result.pagination.totalProducts);
            }
        }
        
        setLoading(false);
        setLoadingMore(false);
    }, [selectedCategory, selectedSort, priceRange, selectedSize, selectedColor, searchQuery]);


    const loadMore = useCallback(() => {
        if (hasMore && !loadingMore) {
            const nextPage = currentPage + 1;
            fetchProducts(nextPage, false);
        }
    }, [hasMore, loadingMore, currentPage, fetchProducts]);

    const lastProductElementRef = useCallback(node => {
        if (loading || loadingMore) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                loadMore();
            }
        });
        if (node) observer.current.observe(node);
    }, [loading, loadingMore, hasMore, loadMore]);

    const applyFilters = () => {
        fetchProducts(1, true);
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
        setCurrentPage(1);
        setHasMore(true);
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

    const fetchAvailableSizes = async () => {
        const result = await handleGetSizes();
        if (result.success) {
            setAvailableSizes(result.sizes);
        }
    };

    useEffect(() => {
        loadFiltersFromStorage();
        fetchAvailableSizes();
    }, []);

    useEffect(() => {
        if (filtersLoaded) {
            fetchProducts(1, true);
            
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
            fetchProducts(1, true);
            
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
                fetchProducts(1, true);
                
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
                            <div key={index} className="animate-pulse bg-white p-4 rounded-lg shadow-sm">
                                <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                                <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                                <div className="bg-gray-200 h-6 rounded w-1/2 mb-2"></div>
                                <div className="flex justify-between items-center">
                                    <div className="bg-gray-200 h-5 rounded w-1/3"></div>
                                    <div className="bg-gray-200 h-8 rounded w-20"></div>
                                </div>
                            </div>
                        ))
                    ) : products.length > 0 ? (
                        products.map((product, index) => {
                            if (products.length === index + 1) {
                                return (
                                    <div ref={lastProductElementRef} key={`${product.id}-${index}`}>
                                        <ProductCard product={product} />
                                    </div>
                                );
                            } else {
                                return <ProductCard key={`${product.id}-${index}`} product={product} />;
                            }
                        })
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                        </div>
                    )}
                </div>
                
                {loadingMore && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={`loading-${index}`} className="animate-pulse bg-white p-4 rounded-lg shadow-sm">
                                <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                                <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                                <div className="bg-gray-200 h-6 rounded w-1/2 mb-2"></div>
                                <div className="flex justify-between items-center">
                                    <div className="bg-gray-200 h-5 rounded w-1/3"></div>
                                    <div className="bg-gray-200 h-8 rounded w-20"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
                {!loading && products.length > 0 && (
                    <div className="text-center mt-8 text-gray-600">
                        <p>Showing {products.length} of {totalProducts} products</p>
                        {!hasMore && (
                            <p className="mt-2 text-sm">You've reached the end of the list</p>
                        )}
                    </div>
                )}            
            </div>
        </div>
    );
};

export default Products;