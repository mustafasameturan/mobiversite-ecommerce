export default function Input({
    type = "text",
    placeholder = "",
    value,
    onChange,
    name,
    id,
    required = false,
    disabled = false,
    autoComplete,
    variant = "default",
    size = "md",
    width = "full",
    className = "",
    label,
    error,
    helperText,
    ...props
}) {
    const baseClasses = "appearance-none relative block px-3 py-3 border placeholder-gray-500 text-gray-900 focus:outline-none focus:z-10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
        default: "border-gray-300 focus:ring-blue-500 focus:border-blue-500",
        form: "border-gray-300 focus:ring-primary-500 focus:border-primary-500",
        error: "border-red-300 focus:ring-red-500 focus:border-red-500 text-red-900 placeholder-red-400",
        success: "border-green-300 focus:ring-green-500 focus:border-green-500"
    };
    
    const sizes = {
        sm: "px-2 py-2 text-sm",
        md: "px-3 py-3 text-sm",
        lg: "px-4 py-4 text-base"
    };
    
    const widths = {
        xs: "w-16",
        sm: "w-24",
        md: "w-48",
        lg: "w-64",
        xl: "w-80",
        "2xl": "w-96",
        fixed: "w-80",
        full: "w-full"
    };
    
    const roundingClasses = {
        none: "rounded-none",
        top: "rounded-t-md",
        bottom: "rounded-b-md",
        full: "rounded-md"
    };
    
    // Determine rounding based on context or explicit prop
    const rounding = props.rounding || "full";
    
    const variantClasses = error ? variants.error : (variants[variant] || variants.default);
    const sizeClasses = sizes[size] || sizes.md;
    const roundingClass = roundingClasses[rounding] || roundingClasses.full;
    const widthClass = widths[width] || widths.full;
    
    const inputClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${roundingClass} ${widthClass} ${className}`.trim();
    
    const inputId = id || name;
    
    return (
        <div className={width === "full" ? "w-full" : ""}>
            {label && (
                <label 
                    htmlFor={inputId} 
                    className={`block text-sm font-medium mb-1 ${error ? 'text-red-700' : 'text-gray-700'} ${className.includes('sr-only-label') ? 'sr-only' : ''}`}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            
            <input
                type={type}
                id={inputId}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                autoComplete={autoComplete}
                className={inputClasses}
                {...props}
            />
            
            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
            
            {helperText && !error && (
                <p className="mt-1 text-sm text-gray-500">
                    {helperText}
                </p>
            )}
        </div>
    );
}
