export function Footer() {
    return (
        <footer className="border-t border-[var(--border)] mt-20 py-8 px-4 text-center">
            <p className="text-xs text-[var(--text-muted)]">
                Swiggy Coupon Hunt. Built with Swiggy MCP. Price updates every 5 minutes
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
                Prices and Coupons are live from Swiggy's API.
            </p>
        </footer>
    );
}