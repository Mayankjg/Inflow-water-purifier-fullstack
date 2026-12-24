"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

const groups = [
    { label: "About Inflow", items: [["Our story", "/about"], ["Industries we serve", "/industries"]] },
    { label: "Solutions", items: [["Home water purifiers", "/products"], ["Commercial RO systems", "/products"], ["Industrial water plants", "/products"], ["Water softeners", "/products"]] },
    { label: "Services", items: [["Installation & commissioning", "/services"], ["Maintenance & repair", "/services"], ["Water testing", "/services"]] },
];
const links = [["Knowledge Centre", "/blog"], ["Contact", "/contact"]];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string | null>(null);
    return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#123b3a] text-white shadow-[0_8px_28px_rgba(7,31,52,.18)]">
        <div className="container-page flex min-h-[76px] items-center justify-between gap-3 sm:gap-8">
            <Link href="/" aria-label="Inflow Water Technologies home" className="block w-[min(160px,calc(100vw-5.5rem))] shrink-0 sm:w-[200px]"><img src="/InflowLogo-transparent.png" alt="Inflow Water Technologies" className="block h-auto w-full object-contain brightness-0 invert" /></Link>
            <nav className="hidden h-[70px] items-center gap-1 lg:flex" onMouseLeave={() => setActive(null)}>
                {groups.map(group => <div key={group.label} className="relative h-full" onMouseEnter={() => setActive(group.label)}>
                    <button onClick={() => setActive(active === group.label ? null : group.label)} className={`flex h-full items-center gap-2 border-b-[3px] px-4 pt-[3px] text-sm font-semibold transition ${active === group.label ? "border-[#d8f36a] text-[#d8f36a]" : "border-transparent text-white/90 hover:text-[#d8f36a]"}`}>{group.label}<ChevronDown size={14} /></button>
                    {active === group.label && <div className="absolute left-0 top-full z-50 min-w-64 rounded-b-xl border border-white/10 bg-[#123b3a] p-2 shadow-[0_16px_36px_rgba(7,31,52,.3)]"><div className="border-l-2 border-[#d8f36a] pl-2">{group.items.map(([label, href])=><Link onClick={() => setActive(null)} className="group/link flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-[#d8f36a]" href={href} key={label}>{label}<ArrowUpRight className="text-white/40 transition group-hover/link:text-[#d8f36a]" size={15}/></Link>)}</div></div>}
                </div>)}
                {links.map(([label, href])=><Link key={href} href={href} className="px-4 text-sm font-semibold text-white/90 hover:text-[#d8f36a]">{label}</Link>)}
                <Link href="/inquiry" className="ml-3 inline-flex items-center gap-2 rounded-lg bg-[#d8f36a] px-5 py-3 text-sm font-bold text-[#123b3a] transition hover:bg-[#c9e85a]">Request a quote <ArrowUpRight size={16}/></Link>
            </nav>
            <button aria-label="Toggle navigation" aria-expanded={open} className="p-2 text-white lg:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
        {open && <nav className="max-h-[calc(100vh-100px)] overflow-y-auto border-t border-white/10 bg-[#123b3a] p-5 lg:hidden">{groups.map(group=><div key={group.label} className="border-b border-white/10 py-2"><button className="flex w-full items-center justify-between py-3 font-bold text-white" onClick={()=>setActive(active===group.label?null:group.label)}>{group.label}<ChevronDown size={16}/></button>{active===group.label&&<div className="grid pb-3 pl-3">{group.items.map(([label,href])=><Link onClick={()=>setOpen(false)} className="py-2 text-sm text-white/70 hover:text-[#d8f36a]" href={href} key={label}>{label}</Link>)}</div>}</div>)}{links.map(([label,href])=><Link onClick={()=>setOpen(false)} className="block border-b border-white/10 py-4 font-semibold text-white" href={href} key={href}>{label}</Link>)}<Link onClick={()=>setOpen(false)} className="mt-4 inline-flex rounded-lg bg-[#d8f36a] px-5 py-3 font-bold text-[#123b3a]" href="/inquiry">Request a quote <ArrowUpRight className="ml-2" size={16}/></Link></nav>}
    </header>;
}
