export default function Button({ 
    children, 
    onClick, 
    type = "button", 
    variant = "primary", 
    size = "md",
    className = "",
    disabled = false,
    ...props 
}) {
    const baseClasses = "cursor-pointer font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 border border-transparent",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500 border border-gray-300",
        outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 focus:ring-blue-500",
        link: "text-blue-600 hover:text-blue-800 underline bg-transparent border-none focus:ring-blue-500",
        squareWhite: "flex items-center justify-center bg-white rounded-md text-gray-700 hover:bg-gray-100",
        squareGray: "flex items-center justify-center rounded-md bg-gray-100 text-slate-600 hover:bg-gray-200"
    };
    
    const sizes = {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-3 text-sm",
        lg: "px-6 py-3 text-base",
        full: "w-full flex justify-center px-4 py-3 text-sm",
        square: "h-10 w-10 text-sm"
    };
    
    const variantClasses = variants[variant] || variants.primary;
    const sizeClasses = sizes[size] || sizes.md;
    
    const buttonClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();
    
    return (
        <button 
            type={type}
            onClick={onClick}
            className={buttonClasses}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}