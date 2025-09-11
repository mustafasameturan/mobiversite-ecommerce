'use client';

const ColorFilter = ({ 
    selectedColor, 
    onColorChange,
    htmlFor = "color"
}) => {
    const colors = ['Black', 'White', 'Blue', 'Navy', 'Red', 'Green', 'Gray', 'Brown', 'Gold', 'Silver', 'Rose Gold', 'White Gold', 'Pink', 'Khaki'];
    const colorMapping = {
        'Black': 'bg-black',
        'White': 'bg-white border-gray-300',
        'Blue': 'bg-blue-500',
        'Navy': 'bg-blue-900',
        'Red': 'bg-red-500',
        'Green': 'bg-green-500',
        'Gray': 'bg-gray-500',
        'Brown': 'bg-amber-800',
        'Gold': 'bg-yellow-400',
        'Silver': 'bg-gray-300',
        'Rose Gold': 'bg-pink-300',
        'White Gold': 'bg-gray-100 border-gray-300',
        'Pink': 'bg-pink-500',
        'Khaki': 'bg-yellow-600',
        'Striped': 'bg-gradient-to-r from-blue-500 to-white'
    };

    const handleColorClick = (colorValue) => {
        const newColor = selectedColor === colorValue ? null : colorValue;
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
                        key={color}
                        onClick={() => handleColorClick(color)}
                        className={`h-6 w-6 rounded-full border-2 transition-all ${colorMapping[color] || 'bg-gray-400'} ${
                            selectedColor === color
                                ? 'border-white ring-2 ring-blue-600'
                                : (color === 'White' || color === 'White Gold') 
                                    ? 'border-gray-300 hover:border-blue-400' 
                                    : 'border-white hover:border-blue-400'
                        }`}
                        title={color}
                        aria-label={`Select ${color} color`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ColorFilter;
