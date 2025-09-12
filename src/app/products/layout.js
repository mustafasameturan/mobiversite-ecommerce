export default function ProductsLayout({ children }) {
    return (
        <main className="flex-1 px-6 py-8 min-h-[calc(100vh-5rem)] bg-gray-50">
            {children}
        </main>
    );
}