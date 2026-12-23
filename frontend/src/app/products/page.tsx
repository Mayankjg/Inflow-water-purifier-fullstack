import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
export default function Products() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Our products" title="Water purification systems" description="Browse sample domestic, commercial and industrial solutions. Confirm suitability with a water quality assessment." />
        <div className="mb-8 flex flex-wrap justify-center gap-2">{["All", "Domestic", "Commercial", "Industrial"].map(x => <span className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-ocean" key={x}>{x}</span>)}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>
    </div>
}
