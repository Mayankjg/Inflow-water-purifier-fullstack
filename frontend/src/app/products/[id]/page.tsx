import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
export function generateStaticParams() { return products.map(p => ({ id: String(p.id) })) }
export default async function ProductDetail({ params }: { params: { id: string } }) {
    const p = products.find(x => x.id === Number(params.id)); if (!p) notFound();
    return <div className="container-page py-10 md:py-12">
        <div className="grid gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl bg-blue-50">
                <img className="h-full min-h-80 w-full object-cover" src={p.imageUrl} alt={p.name} />
            </div>
            <div>
                <p className="font-bold uppercase tracking-widest text-ocean">{p.category}</p>
                <h1 className="mt-3 text-4xl font-black text-deep">{p.name}</h1>
                <p className="mt-4 leading-8 text-slate-600">{p.description}</p>
                <p className="mt-5 text-2xl font-black text-deep">
                    {p.price ? `₹${p.price.toLocaleString("en-IN")}` : "Price on request"}</p>
                <p className="mt-2 text-sm text-slate-600">Capacity: {p.capacity}</p>
                <h2 className="mt-8 font-extrabold text-deep">Key features</h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-slate-600">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                <p className="mt-6 text-sm text-slate-500">Final configuration and suitability depend on water analysis and site requirements.</p>
                <Link className="btn-primary mt-7" href={`/inquiry?product=${p.id}`}>Request a Quote</Link>
            </div>
        </div>
    </div>
}
