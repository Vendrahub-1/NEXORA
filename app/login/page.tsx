import Link from "next/link";
import { StorePage, EmptyState } from "@/app/components/store-page";
export default function LoginPage(){return <StorePage title="Sign in" description="Customer authentication is not yet connected."><EmptyState title="Login is not available">No credentials are requested or stored on this page.</EmptyState><div className="action-links"><Link href="/register">Registration</Link><Link href="/forgot-password">Forgot password?</Link></div></StorePage>}
