export default function Page() {
    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h1>Welcome to Zarrcore</h1>
            <p>Select a page to navigate:</p>
            <nav style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a href="/forms">Form Example</a>
            </nav>
        </div>
    );
}
