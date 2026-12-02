import Link from "next/link";

const links = [
  ["Categories", "/categories"], ["Search", "/search"], ["Wishlist", "/wishlist"],
  ["Cart", "/cart"], ["Orders", "/orders"], ["Account", "/account"],
];

export function SiteHeader() {
  return <header className="store-header"><Link className="store-brand" href="/">NEXORA</Link><nav aria-label="Customer navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav></header>;
}

export function SiteFooter() {
  return <footer className="store-footer"><Link className="store-brand" href="/">NEXORA</Link><nav aria-label="Policies and help"><Link href="/support">Support</Link><Link href="/returns">Returns</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav><small>© {new Date().getFullYear()} NEXORA · Catalogue not live yet</small></footer>;
}
