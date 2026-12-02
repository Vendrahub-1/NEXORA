import Link from "next/link";
import { departments } from "@/lib/catalog";
import { StorePage } from "@/app/components/store-page";
export default function CategoriesPage(){return <StorePage title="Shop by department" description="Explore the eight planned NEXORA departments. Product listings are hidden until supplier data and availability can be verified."><ul className="store-category-grid">{departments.map((dept,i)=><li key={dept.slug}><Link href={`/categories/${dept.slug}`}><small>0{i+1}</small><strong>{dept.name}</strong><span>{dept.description}</span><b aria-hidden="true">↗</b></Link></li>)}</ul></StorePage>}
