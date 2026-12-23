"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

const groups = [
    { label: "About Inflow", href: "/about", items: [["Our story", "/about"], ["Industries we serve", "/industries"]] },
    { label: "Solutions", href: "/products", items: [["Home water purifiers", "/products"], ["Commercial RO systems", "/products"], ["Industrial water plants", "/products"], ["Water softeners", "/products"]] },
    { label: "Services", href: "/services", items: [["Installation & commissioning", "/services"], ["Maintenance & repair", "/services"], ["Water testing", "/services"]] },
];
const links = [["Knowledge Centre", "/blog"], ["Contact", "/contact"]];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string | null>(null);
    return <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-[0_8px_28px_rgba(7,31,52,.06)] backdrop-blur-xl">
        <div className="container-page flex min-h-[76px] items-center justify-between gap-3 sm:gap-8">
            <Link href="/" aria-label="Inflow Water Technologies home" className="block w-[min(160px,calc(100vw-5.5rem))] shrink-0 sm:w-[200px]"><img src="/InflowLogo-transparent.png" alt="Inflow Water Technologies" className="block h-auto w-full object-contain" /></Link>
            <nav className="hidden h-[70px] items-center gap-1 lg:flex" onMouseLeave={() => setActive(null)}>
                {groups.map(group => <div key={group.label} className="h-full" onMouseEnter={() => setActive(group.label)}>
                    <button onClick={() => setActive(active === group.label ? null : group.label)} className={`flex h-full items-center gap-2 border-b-[3px] px-4 pt-[3px] text-sm font-semibold transition ${active === group.label ? "border-cyan-600 text-cyan-800" : "border-transparent text-slate-800 hover:text-cyan-800"}`}>{group.label}<ChevronDown size={14} /></button>
                    {active === group.label && <div className="absolute left-0 right-0 top-full border-t border-slate-100 bg-white shadow-xl"><div className="container-page grid grid-cols-[.8fr_1.2fr] gap-12 py-9"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700">{group.label}</p><h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight text-[#102f46]">Water expertise for every requirement.</h2><Link onClick={() => setActive(null)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-800" href={group.href}>Explore {group.label}<ArrowUpRight size={16}/></Link></div><div className="grid grid-cols-2 gap-x-8">{group.items.map(([label, href])=><Link onClick={() => setActive(null)} className="border-b border-slate-100 py-4 text-sm font-semibold text-slate-700 hover:text-cyan-800" href={href} key={label}>{label}<ArrowUpRight className="ml-2 inline" size={14}/></Link>)}</div></div></div>}
                </div>)}
                {links.map(([label, href])=><Link key={href} href={href} className="px-4 text-sm font-semibold text-slate-800 hover:text-cyan-800">{label}</Link>)}
                <Link href="/inquiry" className="ml-3 inline-flex items-center gap-2 bg-[#0877c9] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#075fa3]">Request a quote <ArrowUpRight size={16}/></Link>
            </nav>
            <button aria-label="Toggle navigation" aria-expanded={open} className="p-2 text-[#102f46] lg:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
        {open && <nav className="max-h-[calc(100vh-100px)] overflow-y-auto border-t border-slate-100 bg-white p-5 lg:hidden">{groups.map(group=><div key={group.label} className="border-b border-slate-100 py-2"><button className="flex w-full items-center justify-between py-3 font-bold text-[#102f46]" onClick={()=>setActive(active===group.label?null:group.label)}>{group.label}<ChevronDown size={16}/></button>{active===group.label&&<div className="grid pb-3 pl-3">{group.items.map(([label,href])=><Link onClick={()=>setOpen(false)} className="py-2 text-sm text-slate-600" href={href} key={label}>{label}</Link>)}</div>}</div>)}{links.map(([label,href])=><Link onClick={()=>setOpen(false)} className="block border-b border-slate-100 py-4 font-semibold text-[#102f46]" href={href} key={href}>{label}</Link>)}<Link onClick={()=>setOpen(false)} className="mt-4 inline-flex bg-[#0877c9] px-5 py-3 font-bold text-white" href="/inquiry">Request a quote <ArrowUpRight className="ml-2" size={16}/></Link></nav>}
    </header>;
}
