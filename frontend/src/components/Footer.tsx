import Link from "next/link";
import { Droplet, MapPin, Phone, Mail } from "lucide-react";
export default function Footer() {
    return <footer className="bg-deep text-white"><div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div><div className="mb-3 flex items-center gap-2 text-2xl font-extrabold"><Droplet />Inflow Water Technologies</div><p className="max-w-xs text-sm leading-6 text-blue-100">Inflow water solutions for homes, businesses and industries. Your water, our responsibility.</p></div>
        <div><h3 className="mb-4 font-bold">Quick Links</h3><div className="grid gap-2 text-sm text-blue-100"><Link href="/about">About Us</Link><Link href="/products">Products</Link><Link href="/services">Services</Link><Link href="/blog">Knowledge Centre</Link></div></div>
        <div><h3 className="mb-4 font-bold">Contact</h3><div className="grid gap-3 text-sm text-blue-100"><p className="flex gap-2"><Phone size={17} /> +91 98980 47338</p><p className="flex gap-2"><Phone size={17} /> +91 93240 31413</p><p className="flex gap-2"><Mail size={17} /> inflowro@gmail.com</p><p className="flex gap-2"><MapPin size={60} /> Shop No 1,  Biulding No 11,  Shanti Nagar,  Kopri, Opposite Raju Cold Drink,  Near Sai Baba Mandir, Thane East-400603</p></div></div>
        <div><h3 className="mb-4 font-bold">Need a solution?</h3><p className="mb-4 text-sm text-blue-100">Tell us about your water requirement and our team will get in touch.</p><Link className="btn-light" href="/inquiry">Request a Quote</Link></div>
    </div><div className="border-t border-white/15 py-5 text-center text-xs text-blue-200">© {new Date().getFullYear()} Inflow Water Technologies. Replace this demo brand with your company details.</div></footer>
}
