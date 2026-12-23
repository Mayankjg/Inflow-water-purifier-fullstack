import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
    return <article className="card group overflow-hidden">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-100">
            <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={product.imageUrl} alt={product.name} />
            <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-800 backdrop-blur">{product.category}</span>
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold tracking-tight text-[#123247]">{product.name}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{product.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <strong className="text-sm text-[#123247]">{product.price ? `₹${product.price.toLocaleString("en-IN")}` : "Request price"}</strong>
                <Link className="flex items-center gap-1 text-sm font-bold text-cyan-800" href={`/products/${product.id}`}>View details <ArrowUpRight size={16} /></Link>
            </div>
        </div>
    </article>;
}
