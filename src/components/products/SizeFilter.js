'use client';

import { useState } from 'react';

const SizeFilter = ({ 
    sizes = ['S', 'M', 'L', 'XL'], 
    selectedSize, 
    onSizeChange,
    htmlFor = "size"
}) => {
    const [currentSize, setCurrentSize] = useState(selectedSize || null);

    const handleSizeClick = (size) => {
        const newSize = currentSize === size ? null : size;
        setCurrentSize(newSize);
        if (onSizeChange) {
            onSizeChange(newSize);
        }
    };

    return (
        <div>
            <label className="block text-slate-700 text-sm font-medium leading-normal pb-2" htmlFor={htmlFor}>
                Size
            </label>
            <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                    <button
                        key={size}
                        onClick={() => handleSizeClick(size)}
                        className={`px-3 py-1 text-sm border rounded-md transition-colors ${
                            currentSize === size
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                        }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SizeFilter;
