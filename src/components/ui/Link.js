import NextLink from 'next/link';

export default function Link({ 
    children, 
    href, 
    variant = "default", 
    size = "md",
    className = "",
    external = false,
    disabled = false,
    ...props 
}) {
    const baseClasses = "inline-flex items-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";
    
    const variants = {
        default: "text-blue-600 hover:text-blue-800 focus:ring-blue-500",
        primary: "text-blue-600 hover:text-blue-700 focus:ring-blue-500",
        secondary: "text-gray-600 hover:text-gray-800 focus:ring-gray-500",
        muted: "text-gray-500 hover:text-gray-700 focus:ring-gray-500",
        danger: "text-red-600 hover:text-red-800 focus:ring-red-500",
        success: "text-green-600 hover:text-green-800 focus:ring-green-500",
        underline: "text-blue-600 hover:text-blue-800 underline focus:ring-blue-500",
        button: "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md border border-transparent focus:ring-blue-500",
        outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md focus:ring-blue-500"
    };
    
    const sizes = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl"
    };
    
    const variantClasses = variants[variant] || variants.default;
    const sizeClasses = sizes[size] || sizes.md;
    
    const linkClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${className}`.trim();
    
    if (external || disabled || !href) {
        return (
            <a 
                href={disabled ? undefined : href}
                className={linkClasses}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...props}
            >
                {children}
            </a>
        );
    }
    
    return (
        <NextLink href={href} className={linkClasses} {...props}>
            {children}
        </NextLink>
    );
}
