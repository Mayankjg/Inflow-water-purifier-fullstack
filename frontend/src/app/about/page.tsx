import SectionTitle from "@/components/SectionTitle";
import { ShieldCheck, HeartHandshake, Target } from "lucide-react";
export default function About() {
    return <div className="container-page py-14">
        <SectionTitle eyebrow="Who we are" title="About Inflow Water" description="We help homes, businesses and industries explore dependable water treatment solutions." />
        <div className="grid items-center gap-10 md:grid-cols-2">
            <img className="h-80 w-full rounded-3xl object-cover" src="https://images.squarespace-cdn.com/content/v1/5e8f2430609470240c1af8ca/1596463994232-MEEEFWFVOA01J5LYI4I1/IMG_0697-min.jpg?format=2500w" alt="Industrial reverse osmosis water treatment plant" />
            <div>
                <h2 className="text-3xl font-extrabold text-deep">Clean water. Better tomorrow.</h2>
                <p className="mt-4 leading-8 text-slate-600">Inflow is a sample company profile for a water purification business. Replace this copy with your actual company story, experience, certifications and service locations.</p>
                <p className="mt-3 leading-8 text-slate-600">Our approach starts with understanding the water source, usage and customer requirements before recommending a suitable solution.</p>
            </div>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">{[[Target, "Our Mission", "Make water treatment solutions easier to understand and access."], [HeartHandshake, "Our Values", "Honest guidance, dependable support and customer care."], [ShieldCheck, "Our Commitment", "Recommend systems based on real requirements and verified specifications."]].map(([I, t, d]: any) => <div className="card p-6" key={t}><I className="mb-4 text-ocean" />
            <h3 className="font-bold text-deep">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{d}
            </p>
        </div>)}
        </div>
    </div>
}
