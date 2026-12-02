import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/app/components/site-chrome";

export function StorePage({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return <><SiteHeader/><main className="store-page"><Link className="back-link" href="/">← NEXORA home</Link><p className="store-eyebrow">NEXORA · CUSTOMER</p><h1>{title}</h1><p className="store-description">{description}</p>{children}</main><SiteFooter/></>;
}

export function EmptyState({ title = "Not available yet", children }: { title?: string; children: React.ReactNode }) {
  return <section className="empty-state" role="status"><span className="empty-mark" aria-hidden="true">N</span><h2>{title}</h2><p>{children}</p></section>;
}
