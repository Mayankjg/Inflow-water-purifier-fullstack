import SectionTitle from "@/components/SectionTitle";
import { services } from "@/lib/data";
import { Wrench, Settings, Filter, HeartHandshake } from "lucide-react";
const icons = [Wrench, Settings, Filter, HeartHandshake, Wrench, Filter];
export default function Services() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Support and care" title="Our services" description="Support options for installation, maintenance and water treatment systems." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(([name, desc], i) => {
            const I = icons[i];
            return <article className="card p-7" key={name}>
                <div className="mb-5 inline-flex rounded-2xl bg-aqua p-4 text-ocean">
                    <I />
                </div>
                <h2 className="text-xl font-extrabold text-deep">{name}</h2>
                <p className="mt-3 leading-7 text-slate-600">{desc}</p>
            </article>
        }
        )}
        </div>
    </div>
}
