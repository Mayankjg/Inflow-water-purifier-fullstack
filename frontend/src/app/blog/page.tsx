import SectionTitle from "@/components/SectionTitle";
import { posts } from "@/lib/data";
export default function Blog() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Knowledge centre" title="Water knowledge" description="Helpful introductory articles about water purification, system selection and maintenance." />
        <div className="grid gap-6 md:grid-cols-3">{posts.map(([title, desc], i) => <article className="card overflow-hidden" key={title}>
            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-sky-100 to-blue-300 text-5xl font-black text-ocean">0{i + 1}</div>
            <div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-ocean">Water guide</p>
                <h2 className="mt-2 text-xl font-extrabold text-deep">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{desc}</p>
            </div>
        </article>)}
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">Educational content only. Actual treatment needs depend on water test results.</p>
    </div>
}
