import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return <footer className="border-t border-white/10 bg-[#123b3a] text-white">
        <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div><Link href="/" className="mb-4 inline-block"><img src="/InflowLogo-transparent.png" alt="Inflow Water Technologies" className="block h-auto w-56 object-contain brightness-0 invert" /></Link><p className="max-w-xs text-sm leading-6 text-white/70">Water purification solutions for homes, businesses and industries. Your water, our responsibility.</p></div>
            <div><h3 className="mb-4 font-bold text-[#d8f36a]">Explore</h3><div className="grid gap-2 text-sm text-white/70"><Link className="hover:text-[#d8f36a]" href="/about">About Us</Link><Link className="hover:text-[#d8f36a]" href="/products">Solutions</Link><Link className="hover:text-[#d8f36a]" href="/industries">Industries</Link><Link className="hover:text-[#d8f36a]" href="/services">Services</Link><Link className="hover:text-[#d8f36a]" href="/blog">Knowledge Centre</Link></div></div>
            <div><h3 className="mb-4 font-bold text-[#d8f36a]">Contact</h3><div className="grid gap-3 text-sm text-white/70"><p className="flex gap-2"><Phone size={17} /> +91 98980 47338</p><p className="flex gap-2"><Phone size={17} /> +91 93240 31413</p><p className="flex gap-2"><Mail size={17} /> inflowro@gmail.com</p><p className="flex gap-2"><MapPin className="shrink-0" size={19} /> Shop No 1, Building No 11, Shanti Nagar, Kopri, Thane East 400603</p></div></div>
            <div><h3 className="mb-4 font-bold text-[#d8f36a]">Need a solution?</h3><p className="mb-4 text-sm text-white/70">Tell us about your water requirement and our team will get in touch.</p><Link className="btn-primary !bg-[#d8f36a] !text-[#123b3a] shadow-none hover:!bg-[#c9e85a]" href="/inquiry">Request a quote</Link></div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">© {new Date().getFullYear()} Inflow Water Technologies. All rights reserved.</div>
    </footer>;
}
