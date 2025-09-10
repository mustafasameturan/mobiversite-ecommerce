'use client';

import { useState } from 'react';

const PriceRange = ({ 
    min = 0, 
    max = 1000, 
    value = 0, 
    onChange,
    htmlFor = "price"
}) => {
    const [currentValue, setCurrentValue] = useState(value);

    const handleChange = (e) => {
        const newValue = parseInt(e.target.value);
        setCurrentValue(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div>
            <label className="block text-slate-700 text-sm font-medium leading-normal pb-2" htmlFor={htmlFor}>
                Price Range
            </label>
            <input 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" 
                id={htmlFor} 
                max={max} 
                min={min} 
                type="range" 
                value={currentValue}
                onChange={handleChange}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>${min}</span>
                <span className="font-medium text-slate-700">${currentValue}</span>
                <span>${max}+</span>
            </div>
        </div>
    );
};

export default PriceRange;
