import Link from "next/link";
import { ShieldCheck, Droplets, Zap, Headphones, ArrowRight, CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import { products, services } from "@/lib/data";  
export default function Home() {
    return <>
        <section className="overflow-hidden bg-gradient-to-br from-[#eaf7ff] via-white to-[#cdeeff]">
            <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
                <div>
                    <p className="mb-4 text-xs font-extrabold uppercase tracking-[.22em] text-ocean">Pure water • Healthy life</p>
                    <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-deep sm:text-6xl">Pure Water,<br />
                        <span className="text-ocean">Healthy Life</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Discover thoughtful water purification solutions for your home, business and industry.</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link className="btn-primary" href="/products">Explore Products <ArrowRight className="ml-2" size={18} />
                        </Link>
                        <Link className="btn-light border border-blue-200" href="/inquiry">Get Free Consultation</Link>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-deep">
                        <span className="flex items-center gap-2">
                            <ShieldCheck className="text-ocean" /> Quality focused</span>
                        <span className="flex items-center gap-2">
                            <Headphones className="text-ocean" /> Service support</span>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-8 rounded-full bg-sky-300/40 blur-3xl" />
                    <img className="relative mx-auto max-h-[480px] w-full rounded-[2rem] object-cover shadow-soft" src="https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=1200&q=85" alt="Clean drinking water and water purifier" />
                </div>
            </div>
        </section>

        <section className="container-page grid grid-cols-2 gap-4 py-8 sm:grid-cols-4">{[[Droplets, "Water solutions"], [ShieldCheck, "Quality focused"], [Zap, "Efficient systems"], [Headphones, "Service support"]].map(([Icon, label]: any) => <div className="card flex items-center gap-3 p-4" key={label}>
            <Icon className="shrink-0 text-ocean" />
            <span className="text-sm font-bold text-deep">{label}</span>
        </div>
        )}
        </section>

        <section className="container-page py-16">
            <SectionTitle eyebrow="Our range" title="Purification for every need" description="Explore selected solutions for homes, commercial spaces and industrial applications." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 3).map(p => <ProductCard key={p.id} product={p} />
            )}
            </div>
            <div className="mt-8 text-center">
                <Link className="btn-primary" href="/products">View All Products</Link>
            </div>
        </section>
        <section className="bg-aqua py-16">
            <div className="container-page">
                <SectionTitle eyebrow="What we do" title="Complete water care" description="From choosing a suitable system to ongoing care, our team can help at every step." />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(([name, desc]) => <div className="card p-6" key={name}>
                    <CheckCircle2 className="mb-4 text-ocean" />
                    <h3 className="font-extrabold text-deep">{name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
                </div>
                )}
                </div>
            </div>
        </section>

        <section className="container-page py-16">
            <div className="rounded-[2rem] bg-deep px-7 py-12 text-center text-white sm:px-14">
                <h2 className="text-3xl font-black">Need help choosing the right system?</h2>
                <p className="mx-auto mt-3 max-w-xl text-blue-100">Share your water source and daily requirement. We’ll help you explore suitable options.</p>
                <Link className="btn-light mt-7" href="/inquiry">Request a Consultation</Link>
            </div>
        </section>
    </>
}
