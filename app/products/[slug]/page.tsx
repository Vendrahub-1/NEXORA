import { notFound } from "next/navigation";
import { StorePage, EmptyState } from "@/app/components/store-page";
type Props={params:Promise<{slug:string}>};
export default async function ProductPage({params}:Props){const {slug}=await params;void slug;notFound();return <StorePage title="Product" description="Product information"><EmptyState>No verified product is available.</EmptyState></StorePage>}
