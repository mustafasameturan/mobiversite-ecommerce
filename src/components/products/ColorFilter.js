'use client';

import { useState } from 'react';

const ColorFilter = ({ 
    colors = [
        { name: 'Black', value: 'black', bgColor: 'bg-black' },
        { name: 'White', value: 'white', bgColor: 'bg-white' },
        { name: 'Blue', value: 'blue', bgColor: 'bg-blue-500' },
        { name: 'Red', value: 'red', bgColor: 'bg-red-500' },
        { name: 'Green', value: 'green', bgColor: 'bg-green-500' }
    ], 
    selectedColor, 
    onColorChange,
    htmlFor = "color"
}) => {
    const [currentColor, setCurrentColor] = useState(selectedColor || null);

    const handleColorClick = (colorValue) => {
        const newColor = currentColor === colorValue ? null : colorValue;
        setCurrentColor(newColor);
        if (onColorChange) {
            onColorChange(newColor);
        }
    };

    return (
        <div>
            <label className="block text-slate-700 text-sm font-medium leading-normal pb-2" htmlFor={htmlFor}>
                Color
            </label>
            <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                    <button
                        key={color.value}
                        onClick={() => handleColorClick(color.value)}
                        className={`h-6 w-6 rounded-full border-2 transition-all ${color.bgColor} ${
                            currentColor === color.value
                                ? 'border-white ring-2 ring-blue-600'
                                : color.value === 'white' 
                                    ? 'border-gray-300 hover:border-blue-400' 
                                    : 'border-white hover:border-blue-400'
                        }`}
                        title={color.name}
                        aria-label={`Select ${color.name} color`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ColorFilter;
