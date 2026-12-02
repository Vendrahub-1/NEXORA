import { notFound } from "next/navigation";
import { departments } from "@/lib/catalog";
import { StorePage, EmptyState } from "@/app/components/store-page";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return departments.map(({slug})=>({slug}));}
export default async function DepartmentPage({params}:Props){const {slug}=await params;const dept=departments.find(item=>item.slug===slug);if(!dept)notFound();return <StorePage title={dept.name} description={dept.description}><h2 className="subheading">Browse categories</h2><ul className="subcategory-list">{dept.categories.map((category,index)=><li key={category}><small>{String(index+1).padStart(2,"0")}</small>{category}</li>)}</ul><EmptyState title="No verified products yet">We will list products here after supplier details, price, inventory, and delivery eligibility are confirmed. No items are available to purchase.</EmptyState></StorePage>}
