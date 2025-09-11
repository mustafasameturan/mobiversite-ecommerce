export default function Layout({ children }) {
    return (
        <main className="min-h-[calc(100vh-5rem)] px-6 py-6">
            {children}
        </main>
    );
}