export default function AuthLayout({ children }) {
    return (
        <main className="min-h-[calc(100vh-5rem)]  bg-gray-50">
            {children}
        </main>
    );
}