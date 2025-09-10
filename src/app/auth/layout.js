export default function AuthLayout({ children }) {
    return (
        <div className="flex flex-col min-h-[calc(100vh-5rem)]">
            {children}
        </div>
    );
}