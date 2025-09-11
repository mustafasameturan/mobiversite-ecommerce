export default function AuthLayout({ children }) {
    return (
        <main className="flex flex-col min-h-[calc(100vh-5rem)]">
            {children}
        </main>
    );
}