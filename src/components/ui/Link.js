import NextLink from 'next/link';

export default function Link({ 
    children, 
    href, 
    variant = "default", 
    size = "md",
    className = "",
    ...props 
}) {
    const baseClasses = "inline-flex items-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";
    
    const variants = {
        primary: "text-blue-600 hover:text-blue-700",
        muted: "text-gray-500 hover:text-gray-700"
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
    
    const linkClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();
    
    return (
        <NextLink href={href} className={linkClasses} {...props}>
            {children}
        </NextLink>
    );
}
