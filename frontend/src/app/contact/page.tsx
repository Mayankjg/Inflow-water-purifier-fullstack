import SectionTitle from "@/components/SectionTitle";
import { ContactForm } from "@/components/Forms";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
export default function Contact() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Get in touch" title="Contact us" description="Have a question about a product, installation or service? Send us a message." />
        <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">{[[Phone, "Call us", "+91 98980 47338 || +91 93240 31413"], [Mail, "Email us", "inflowro@gmail.com"], [MapPin, "Visit us", "Shop No 1,  Biulding No 11,  Shanti Nagar,  Kopri, Opposite Raju Cold Drink,  Near Sai Baba Mandir, Thane East-400603"], [Clock, "Business hours", "Monday – Saturday, 9 AM – 9 PM"]].map(([I, t, d]: any) => <div className="card flex gap-4 p-5" key={t}>
                <I className="text-ocean" />
                <div>
                    <h3 className="font-bold text-deep">{t}</h3>
                    <p className="mt-1 text-sm text-slate-600">{d}</p>
                </div>
            </div>)}
            </div>
            <ContactForm />
        </div>
    </div>
}
