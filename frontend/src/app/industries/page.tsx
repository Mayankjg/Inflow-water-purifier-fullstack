import SectionTitle from "@/components/SectionTitle";
import { industries } from "@/lib/data";
const descriptions = ["Water solutions for apartments and homes.", "Treatment options for healthcare facilities.", "Solutions for guest and food-service operations.", "Drinking water systems for learning environments.", "Process and utility water treatment applications.", "Workplace drinking water solutions.", "Project-based water treatment systems.", "Solutions tailored to commercial operations."];
export default function Industries() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Who we serve" title="Industries we serve" description="Different applications need different water treatment approaches. We start with your site's requirements." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{industries.map((x, i) => <div className="card p-6" key={x}>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-aqua text-xl font-black text-ocean">{String(i + 1).padStart(2, "0")}</div>
            <h2 className="font-extrabold text-deep">{x}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{descriptions[i]}</p>
        </div>
        )}
        </div>
    </div>
}
