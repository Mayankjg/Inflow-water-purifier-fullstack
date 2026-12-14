"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Droplet } from "lucide-react";
const links = [["Home","/"],["About Us","/about"],["Products","/products"],["Services","/services"],["Industries","/industries"],["Blog","/blog"],["Contact","/contact"]];
export default function Navbar() {
 const [open,setOpen] = useState(false);
 return <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
  <div className="container-page flex h-18 min-h-[72px] items-center justify-between">
   <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold text-deep"><span className="rounded-xl bg-aqua p-2 text-ocean"><Droplet/></span>Inflow Water Technologies</Link>
   <nav className="hidden items-center gap-6 lg:flex">{links.map(([label,url])=><Link className="text-sm font-semibold text-slate-700 hover:text-ocean" href={url} key={url}>{label}</Link>)}<Link className="btn-primary !py-3" href="/inquiry">Get Quote</Link></nav>
   <button aria-label="Toggle navigation" className="rounded-lg p-2 text-deep lg:hidden" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open && <nav className="grid gap-1 border-t border-blue-100 bg-white p-4 lg:hidden">{links.map(([label,url])=><Link onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 font-semibold hover:bg-aqua" href={url} key={url}>{label}</Link>)}<Link onClick={()=>setOpen(false)} className="btn-primary mt-2" href="/inquiry">Get Quote</Link></nav>}
 </header>;
}
