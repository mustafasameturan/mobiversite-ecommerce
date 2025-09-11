'use client';

import { useState } from 'react';

const QuantityInput = ({ 
    value = 1, 
    onChange, 
    min = 1, 
    max = 99, 
    label = "Quantity:",
    className = "" 
}) => {
    const [quantity, setQuantity] = useState(value);

    const handleIncrement = () => {
        if (quantity < max) {
            const newValue = quantity + 1;
            setQuantity(newValue);
            if (onChange) {
                onChange(newValue);
            }
        }
    };

    const handleDecrement = () => {
        if (quantity > min) {
            const newValue = quantity - 1;
            setQuantity(newValue);
            if (onChange) {
                onChange(newValue);
            }
        }
    };

    const handleInputChange = (e) => {
        const newValue = parseInt(e.target.value) || min;
        const clampedValue = Math.max(min, Math.min(max, newValue));
        setQuantity(clampedValue);
        if (onChange) {
            onChange(clampedValue);
        }
    };

    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <div className="flex items-center border border-gray-300 rounded-md bg-white">
                <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={quantity <= min}
                    className="flex items-center justify-center w-10 h-10 text-gray-600 hover:text-gray-800 hover:bg-gray-50 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors rounded-l-md"
                >
                    <span className="material-symbols-outlined text-lg">remove</span>
                </button>
                
                <input
                    type="number"
                    min={min}
                    max={max}
                    value={quantity}
                    onChange={handleInputChange}
                    className="w-16 h-10 text-center text-sm font-medium text-gray-900 bg-transparent border-0 focus:outline-none focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                
                <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={quantity >= max}
                    className="flex items-center justify-center w-10 h-10 text-gray-600 hover:text-gray-800 hover:bg-gray-50 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors rounded-r-md"
                >
                    <span className="material-symbols-outlined text-lg">add</span>
                </button>
            </div>
        </div>
    );
};

export default QuantityInput;
