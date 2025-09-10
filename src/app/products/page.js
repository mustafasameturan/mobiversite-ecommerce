'use client';

import Button from '@/components/ui/Button';
import Dropdown from '@/components/ui/Dropdown';
import PriceRange from '@/components/products/PriceRange';
import SizeFilter from '@/components/products/SizeFilter';
import ColorFilter from '@/components/products/ColorFilter';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const Products = () => {

    const router = useRouter();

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
        <main className="flex-1 px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm max-h-max">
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
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcc8ujMDhJtVS2PSmO6agX5eSqdRmiGi5Dj3zp-W0X8tx0eJlbmfB2d0D4RDZ4ZW_b15nSUccJDAnOu_CNsS_5KFZFWMy-nS9lDlthROCbeg-VPXQyMBhqpivPrDKd2n19PCvoPNvTMDzT07_QfDJrPiUvwWjpQ_bZqI7fA75tgk9xrustA6uQHTSKvBSy6R550VtB3lcL3zKCDM71uzr2wQTHFoqQWZOUs75KsDjohys9SsqIBzqPpyyTPc2gOOCjhKsPBvXTcs4" 
                                     alt="TechGear X500" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Button variant="primary" size='sm'>Add to Cart</Button>
                                        <Button variant="squareWhite" onClick={() => router.push('/products/12')}>
                                            <span className="material-symbols-outlined text-lg"> visibility </span>
                                        </Button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$79.99</p>
                            </div>
                        </div>
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGMrRjrMdVSimFcnXZEzxctSeOB_Keq5S8aO5voRkTR6Ip0F4pqEJSq7iErzoLI0SJSGP7EdogPDLTAmjmwgCLkd6BcQsYrYDrVxua1yyIM6s0kV1453oZ_cnFimfO1wLkM9uyQRxkIo0uAstAJqVsqIW95p_BVo69KXowBg8PdomelOejM8JAgpd_o7P96XVLLx0jB72gzsGMU5oK6P9NLR2BOxF7V8Syut9e6A8cNLmTr0CUaGsA_Pje65WJ2TEfc43V5SDBT58" 
                                     alt="TechGear X500 Pro" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center justify-center h-10 px-4 text-sm font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Add to Cart</button>
                                    <button className="flex items-center justify-center h-10 w-10 bg-white rounded-md text-gray-700 hover:bg-gray-100">
                                        <span className="material-symbols-outlined text-lg"> visibility </span>
                                    </button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500 Pro</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$99.99</p>
                            </div>
                        </div>
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY8R6nB7nm02HjFGlnShdqBMLcx6YAhWq2YgqkIcf9Jh7HoVBB989VqLzaLgWeLPm_DlkVap73Y_Ig0nYbr5y0p-LW8r2GA_EMyXdlk7cvhWOoyUs1xSJaatSRZmY7G8zcJGsWgirFbNddXejemd99zZrMJ9qFZYyoa2TJMRRRCVVew1sGf0B6P9b8mXISAchGS1vWrQ73_IFJWFqeYD1Qa6xilF6T7npG1TFlHS8JED3hEgpsVUa6hbPiORuCKRAcr8S_axgqD2A" 
                                     alt="TechGear X500 Max" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center justify-center h-10 px-4 text-sm font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Add to Cart</button>
                                    <Button variant="squareWhite">
                                        <span className="material-symbols-outlined text-lg"> visibility </span>
                                    </Button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500 Max</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$119.99</p>
                            </div>
                        </div>
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4HQf7V3ySIHT8yMKe_ywpgNEa4Gov8rvhlFVmBaTVNW29U7JeF-xUvcf1SsXZSWDrnvD-Z6DlqLs4SARSigwz0JqYTe8_lJl6AndMmuf2vEMHlRXd1We74J_pUpukMK1FGQrvYaw308NYBJvr-e1NU4sxK8dZEJWhweHuXo3YjWnXeXv2UG2NSrYk2TXhLZ1S9ZIgMeUVvqBS2aoDJ_bkUXSOJmj5L6q3M5QUJVeqmEbKJrMsqdfwXl5S7M3s37RimqvouhxQ31Y" 
                                     alt="TechGear X500 Mini" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center justify-center h-10 px-4 text-sm font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Add to Cart</button>
                                    <button className="flex items-center justify-center h-10 w-10 bg-white rounded-md text-gray-700 hover:bg-gray-100">
                                        <span className="material-symbols-outlined text-lg"> visibility </span>
                                    </button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500 Mini</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$59.99</p>
                            </div>
                        </div>
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image 
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMcIok8Tud6g7vWGa5LoHjLILcmwq8_XF-VTiPSZYixdl6mqXACPhlUWmWkHmmZLXreiivGAnu47FG_0WHxwup5PhzBmXgGR0ej15R6chcJqqibHcPt8_UHzHCU8XZA-BLk7WO2jrsRtOSIjo73-T9TAr7kAufWNRojojkFlIrG2INFUaKF1STU1xuV_tYzzbIdjN6LE9SvrAtGoiZEUVKKe8QWsJ0-c9uxkYhJ5FPFjd0mf8WyxZJqiYj4Lmw83BTJ8FdfzUYExQ" 
                                     alt="TechGear X500 Plus" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center justify-center h-10 px-4 text-sm font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Add to Cart</button>
                                    <button className="flex items-center justify-center h-10 w-10 bg-white rounded-md text-gray-700 hover:bg-gray-100">
                                        <span className="material-symbols-outlined text-lg"> visibility </span>
                                    </button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500 Plus</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$89.99</p>
                            </div>
                        </div>
                        <div className="group relative flex flex-col gap-2 bg-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                             <div className="relative">
                                 <Image
                                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2a_XFkua6f3kZRM8kR5mG7Tnx-ZaA5rUJk6mnYja6IEhpJMBMPsAm0oq3DNKBxV56OQATy0ih7uFxaSGYYOz7cVNxD06xRV7OIh_ATD0O2WQ0qw2fxl640MDwnvirg06MazrVPRdvygk-qTDLP69Fp473nVIGicWejs0CiOnylEKz9755oCM8sDswf42VYC08zHWmpy-9IMRpE-JDsoCq5I9521Pe45nSEBfuZQ-P3GLzI-sa5p9uecjUmQXhhu8nEkN7NXAV5_o" 
                                     alt="TechGear X500 Ultra" 
                                     className="w-full aspect-square object-cover rounded-md"
                                     width="100"
                                     height="100"
                                 />
                                <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-md"></div>
                                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center justify-center h-10 px-4 text-sm font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Add to Cart</button>
                                    <button className="flex items-center justify-center h-10 w-10 bg-white rounded-md text-gray-700 hover:bg-gray-100">
                                        <span className="material-symbols-outlined text-lg"> visibility </span>
                                    </button>
                                </div>
                            </div>
                            <div className="pt-2">
                                <p className="text-slate-800 text-base font-medium leading-normal">TechGear X500 Ultra</p>
                                <p className="text-blue-600 text-base font-semibold leading-normal">$139.99</p>
                            </div>
                        </div>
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
        </main>
    );
};

export default Products;