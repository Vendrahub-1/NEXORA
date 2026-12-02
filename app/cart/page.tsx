import Link from "next/link";
import { StorePage, EmptyState } from "@/app/components/store-page";
export default function CartPage(){return <StorePage title="Shopping cart" description="Review items before checkout."><EmptyState title="Your cart is empty">The product catalogue is not live, so no products can be added to a cart.</EmptyState><p className="center-link"><Link className="store-button" href="/categories">Browse departments</Link></p></StorePage>}
