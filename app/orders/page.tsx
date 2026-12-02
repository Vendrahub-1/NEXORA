import { StorePage, EmptyState } from "@/app/components/store-page";
export default function OrdersPage(){return <StorePage title="Your orders" description="Order history will be available after secure customer authentication and order processing are implemented."><EmptyState title="No order history available">Customer sign-in and order records are not connected yet.</EmptyState></StorePage>}
