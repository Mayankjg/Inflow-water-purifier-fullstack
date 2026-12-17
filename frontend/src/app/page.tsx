import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Droplets, Factory, FlaskConical, Home as HomeIcon, LifeBuoy, Play, ShieldCheck, Waves } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import HeroVideo from "@/components/HeroVideo";
import { products, services } from "@/lib/data";

const segments = [
    { icon: HomeIcon, name: "Homes & communities", detail: "Everyday drinking water solutions for healthier homes.", href: "/products" },
    { icon: Factory, name: "Commercial & industry", detail: "Reliable water systems configured around your process.", href: "/industries" },
    { icon: FlaskConical, name: "Service & support", detail: "Installation, maintenance and expert help when you need it.", href: "/services" },
];

export default function Home() {
    return <>
        <section className="inflow-hero relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#071d2c] md:min-h-[min(760px,calc(100vh-72px))]">
            <HeroVideo />
            <div className="container-page relative py-24 md:py-32">
                <div className="max-w-[760px]">
                    <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em] text-cyan-200"><span className="h-px w-9 bg-cyan-300" />Inflow Water Technologies</p>
                    <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-.04em] text-white sm:text-6xl md:text-[76px]">Water that works<br />for <span className="text-cyan-300">a better world.</span></h1>
                    <p className="mt-7 max-w-[570px] text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">Thoughtfully engineered water purification for homes, businesses and industry. The right solution, backed by people who care.</p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link className="btn-primary !rounded-sm !bg-cyan-500 !px-6 !py-4 !text-sm hover:!bg-cyan-400" href="/products">Explore our solutions <ArrowRight className="ml-3" size={17} /></Link>
                        <Link className="inline-flex items-center gap-2 border border-white/40 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#082b40]" href="/inquiry">Talk to an expert <ArrowUpRight size={17} /></Link>
                    </div>
                </div>
                <div className="mt-16 flex items-center gap-4 text-xs font-semibold uppercase tracking-[.16em] text-white/80"><span className="grid h-10 w-10 place-items-center rounded-full border border-white/40"><Play size={14} fill="currentColor" /></span>Water solutions, made for real life</div>
            </div>
            <div className="absolute bottom-0 right-0 hidden w-[34%] border-l border-t border-white/20 bg-[#072a40]/75 px-8 py-6 backdrop-blur-md lg:block"><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-200">From source to solution</p><p className="mt-2 text-sm leading-6 text-white/85">Practical expertise across the complete water journey.</p></div>
        </section>

        <section className="border-b border-slate-200 bg-white">
            <div className="container-page grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{segments.map(({ icon: Icon, name, detail, href }) => <Link key={name} href={href} className="group flex gap-4 py-7 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-cyan-50 text-cyan-700"><Icon size={21} /></span><span className="flex-1"><span className="flex items-center justify-between font-bold text-[#123247]">{name}<ArrowUpRight className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-700" size={17} /></span><span className="mt-1 block text-sm leading-5 text-slate-500">{detail}</span></span>
            </Link>)}</div>
        </section>

        <section className="bg-[#f5f8f8] py-20 md:py-28">
            <div className="container-page grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
                <div><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-cyan-700">A partner for every drop</p><h2 className="text-4xl font-semibold leading-tight tracking-[-.03em] text-[#123247] sm:text-5xl">Better water begins with the right solution.</h2><p className="mt-6 max-w-lg leading-7 text-slate-600">Every water need is different. We help you find a system that fits your source, capacity and day-to-day requirements—then support it throughout its life.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-800">Get to know Inflow <ArrowRight size={17} /></Link></div>
                <div className="grid gap-4 sm:grid-cols-2">{[[Droplets,"Water treatment","Solutions shaped around your water quality and usage."],[ShieldCheck,"Quality you can trust","Careful recommendations and dependable equipment."],[Waves,"Built for your needs","From compact home units to custom plant capacity."],[LifeBuoy,"Here after installation","Service support to help keep your system running."]].map(([Icon,title,desc]: any)=><div key={title} className="border border-slate-200 bg-white p-6 sm:p-7"><Icon className="mb-8 text-cyan-700" size={25}/><h3 className="font-bold text-[#123247]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p></div>)}</div>
            </div>
        </section>

        <section className="bg-white py-20 md:py-24"><div className="container-page"><SectionTitle eyebrow="Solutions" title="Find the right fit for your water" description="Explore solutions for daily drinking water, commercial operations and demanding industrial applications." /><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0,3).map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="mt-9 text-center"><Link className="btn-primary !rounded-sm" href="/products">View all solutions <ArrowRight className="ml-2" size={17}/></Link></div></div></section>

        <section className="bg-[#eaf3f4] py-20 md:py-24"><div className="container-page"><SectionTitle eyebrow="Our capabilities" title="A complete water care partner" description="Our team supports you from the first conversation through installation and ongoing care."/><div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">{services.map(([name,desc])=><div key={name} className="bg-white p-7"><CheckCircle2 className="mb-5 text-cyan-700" size={21}/><h3 className="font-bold text-[#123247]">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p></div>)}</div></div></section>

        <section className="bg-[#092a3d] py-16 text-white md:py-20"><div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">Let’s talk water</p><h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Have a water challenge to solve?</h2><p className="mt-3 text-blue-100">Tell us what you need. We’ll help you take the next step.</p></div><Link className="inline-flex shrink-0 items-center gap-3 bg-cyan-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-cyan-400" href="/inquiry">Request a consultation <ArrowRight size={17}/></Link></div></section>
    </>
}
