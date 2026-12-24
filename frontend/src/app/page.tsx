import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Droplets, Factory, FlaskConical, Home as HomeIcon, LifeBuoy, ShieldCheck, Waves } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import HomeHeroCarousel from "@/components/HomeHeroCarousel";
import StatsCounter from "@/components/StatsCounter";
import { products, services } from "@/lib/data";

const segments = [
    { icon: HomeIcon, name: "Homes & communities", detail: "Everyday drinking water solutions for healthier homes.", href: "/products" },
    { icon: Factory, name: "Commercial & industry", detail: "Reliable water systems configured around your process.", href: "/industries" },
    { icon: FlaskConical, name: "Service & support", detail: "Installation, maintenance and expert help when you need it.", href: "/services" },
];

export default function Home() {
    return <>
        <HomeHeroCarousel />

        <section className="border-b border-slate-200 bg-white">
            <div className="container-page grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{segments.map(({ icon: Icon, name, detail, href }) => <Link key={name} href={href} className="group flex gap-4 py-7 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-cyan-50 text-cyan-700"><Icon size={21} /></span><span className="flex-1"><span className="flex items-center justify-between font-bold text-[#123247]">{name}<ArrowUpRight className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-700" size={17} /></span><span className="mt-1 block text-sm leading-5 text-slate-500">{detail}</span></span>
            </Link>)}</div>
        </section>

        <section className="bg-[#f5f8f8] py-14 md:py-16">
            <div className="container-page grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
                <div><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-cyan-700">A partner for every drop</p><h2 className="text-4xl font-semibold leading-tight tracking-[-.03em] text-[#123247] sm:text-5xl">Better water begins with the right solution.</h2><p className="mt-6 max-w-lg leading-7 text-slate-600">Every water need is different. We help you find a system that fits your source, capacity and day-to-day requirements—then support it throughout its life.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-800">Get to know Inflow <ArrowRight size={17} /></Link></div>
                <div className="grid gap-4 sm:grid-cols-2">{[[Droplets,"Water treatment","Solutions shaped around your water quality and usage."],[ShieldCheck,"Quality you can trust","Careful recommendations and dependable equipment."],[Waves,"Built for your needs","From compact home units to custom plant capacity."],[LifeBuoy,"Here after installation","Service support to help keep your system running."]].map(([Icon,title,desc]: any)=><div key={title} className="border border-slate-200 bg-white p-6 sm:p-7"><Icon className="mb-8 text-cyan-700" size={25}/><h3 className="font-bold text-[#123247]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p></div>)}</div>
            </div>
        </section>

        <section className="bg-white py-14 md:py-16">
            <div className="container-page">
                <SectionTitle eyebrow="About Inflow" title="Water solutions built for every scale" description="From everyday business needs to large industrial processes, we bring thoughtful engineering and dependable support to every project." />
                <div className="grid gap-7 lg:grid-cols-[1.15fr_.85fr] lg:items-start lg:gap-10">
                    <div className="grid gap-3">
                        {[
                            ["Industrial Products", "Our industrial range supports demanding water treatment requirements.\nSystems can be planned around your source water and process.\nRO plants and pre-treatment options suit different applications.\nCapacity and configuration are tailored to project needs.\nWe support installation, commissioning and ongoing care."],
                            ["Commercial Products", "Commercial systems deliver reliable treated water for daily operations.\nThey are suitable for offices, hotels, restaurants and institutions.\nChoose a configuration to match your water quality and usage.\nCompact layouts help make good use of available space.\nOur team can assist with setup and after-sales service."],
                            ["Our Vision", "We envision a future where access to better water is within reach.\nWe want homes and businesses to make informed water choices.\nWe aim to build trust through practical, responsible solutions.\nInnovation guides how we respond to changing water needs.\nOur work is focused on a healthier and more sustainable world."],
                            ["Our Mission", "We make water treatment easier to understand and choose.\nWe match solutions to each customer's source and requirements.\nWe deliver dependable equipment with careful installation.\nWe stay connected through maintenance and service support.\nEvery project is handled with care, clarity and accountability."],
                            ["Our Strengths", "Our team brings experience across water treatment applications.\nWe offer solutions for domestic, commercial and industrial use.\nThoughtful recommendations begin with your water and capacity needs.\nWe support projects from planning through commissioning.\nResponsive service helps customers care for systems over time."]
                        ].map(([title, description], index) => <article key={title} className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-cyan-200 hover:shadow-md sm:p-5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan-50 text-xs font-extrabold text-cyan-800 transition group-hover:bg-cyan-700 group-hover:text-white">{String(index + 1).padStart(2, "0")}</span>
                            <div><h3 className="text-base font-bold text-[#123247] sm:text-lg">{title}</h3>
                            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{description}</p></div>
                        </article>)}
                    </div>
                    <div className="relative h-[280px] overflow-hidden rounded-2xl bg-[#092a3d] shadow-lg sm:h-[340px] lg:sticky lg:top-24 lg:h-[360px]">
                        <img src={products.find(p => p.category === "Industrial")?.imageUrl} alt="Industrial water treatment plant with filtration equipment" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071d2c]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9"><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-200">Engineered for scale</p><p className="mt-2 max-w-sm text-2xl font-semibold leading-tight">Reliable water treatment for demanding operations.</p></div>
                    </div>
                </div>
                <div className="mt-12 grid grid-cols-2 border-y border-slate-200 bg-[#f5f8f8] sm:grid-cols-4">
                    {[[700, "+", "Total Projects"], [20, "+", "Expert Employees"], [100, "+", "Happy Clients"], [40, "", "Products"]].map(([number, suffix, label]) => <div key={label} className="group border-b border-r border-slate-200 px-5 py-7 text-center transition-colors hover:bg-[#092a3d] sm:border-b-0 sm:py-9">
                        <StatsCounter target={Number(number)} suffix={String(suffix)} />
                        <p className="mt-2 text-xs font-bold uppercase tracking-[.12em] text-slate-600 transition-colors group-hover:text-white sm:text-sm">{label}</p>
                    </div>)}
                </div>
            </div>
        </section>

        <section className="bg-white py-14 md:py-16"><div className="container-page"><SectionTitle eyebrow="Solutions" title="Find the right fit for your water" description="Explore solutions for daily drinking water, commercial operations and demanding industrial applications." /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0,3).map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="mt-7 text-center"><Link className="btn-primary" href="/products">View all solutions <ArrowRight className="ml-2" size={17}/></Link></div></div></section>

        <section className="bg-[#eaf3f4] py-14 md:py-16"><div className="container-page"><SectionTitle eyebrow="Our capabilities" title="A complete water care partner" description="Our team supports you from the first conversation through installation and ongoing care."/><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.map(([name,desc])=><div key={name} className="rounded-xl bg-white p-5"><CheckCircle2 className="mb-3 text-cyan-700" size={21}/><h3 className="font-bold text-[#123247]">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p></div>)}</div></div></section>

        <section className="bg-white py-12 md:py-16">
            <div className="container-page">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#f5f8f8] px-6 py-8 sm:px-10 md:px-14 md:py-12">
                    <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[24px] border-cyan-100/70 sm:h-64 sm:w-64" />
                    <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-start gap-4 sm:gap-6">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-cyan-700 shadow-sm sm:h-14 sm:w-14"><Droplets size={25} /></span>
                            <div>
                                <p className="mb-2 text-xs font-extrabold uppercase tracking-[.2em] text-cyan-700">Let’s talk water</p>
                                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#123247] sm:text-4xl">Have a water challenge to solve?</h2>
                                <p className="mt-3 text-slate-600">Tell us what you need. We’ll help you take the next step.</p>
                            </div>
                        </div>
                        <Link className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-cyan-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-cyan-500" href="/inquiry">Request a consultation <ArrowRight size={17}/></Link>
                    </div>
                </div>
            </div>
        </section>
    </>
}
