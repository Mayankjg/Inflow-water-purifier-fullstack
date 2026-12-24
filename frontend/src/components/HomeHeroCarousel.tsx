"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
    {
        eyebrow: "Inflow Water Technologies",
        title: <>Water that works<br />for <span className="text-cyan-300">a better world.</span></>,
        description: "Thoughtfully engineered water purification for homes, businesses and industry.",
        image: "https://cdn11.bigcommerce.com/s-aeqdk5jomj/content/images/what-is-reverse-osmosis-for-industrial-commercial-ro-systems.jpg",
        alt: "Water purification system",
    },
    {
        eyebrow: "Industrial Treatment Plant",
        title: <>Water treatment<br />built for <span className="text-cyan-300">industry.</span></>,
        description: "Project-based treatment systems designed around your process and capacity needs.",
        image: "https://faimport.com.br/images/arquivos_imagens/planta%20osmose%20duplo%20passo.jpg",
        alt: "Industrial reverse osmosis treatment plant",
    },
    {
        eyebrow: "Commercial Treatment Plant",
        title: <>Dependable water<br />for <span className="text-cyan-300">business.</span></>,
        description: "Commercial water solutions for hotels, offices, restaurants and institutions.",
        image: "https://cpimg.tistatic.com/7165827/b/4/commercial-ro-water-plant-in-uttar-pradesh.jpg",
        alt: "Commercial reverse osmosis water plant",
    },
    {
        eyebrow: "RO Water Systems",
        title: <>Pure water,<br /><span className="text-cyan-300">engineered right.</span></>,
        description: "Explore RO systems for everyday drinking water and demanding applications.",
        image: "https://cpimg.tistatic.com/02667850/b/5/Commercial-RO-Plant.jpg",
        alt: "Reverse osmosis water system",
    },
];

export default function HomeHeroCarousel() {
    const [active, setActive] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(true);
    const [pageVisible, setPageVisible] = useState(true);

    useEffect(() => {
        const updateVisibility = () => setPageVisible(!document.hidden);
        updateVisibility();
        document.addEventListener("visibilitychange", updateVisibility);
        return () => document.removeEventListener("visibilitychange", updateVisibility);
    }, []);

    useEffect(() => {
        if (!pageVisible) return;
        const timer = window.setInterval(() => setActive(current => current + 1), 5000);
        return () => window.clearInterval(timer);
    }, [pageVisible]);

    const finishLoop = () => {
        if (active !== slides.length) return;
        setTransitionEnabled(false);
        setActive(0);
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => setTransitionEnabled(true)));
    };

    return <section className="inflow-hero bg-[#f7fafb] px-4 py-5 sm:px-6 md:py-8">
      <div className="container-page">
       <div className="relative isolate min-h-[440px] overflow-hidden rounded-2xl bg-[#071d2c] shadow-[0_20px_55px_rgba(7,29,44,.16)] sm:rounded-3xl md:min-h-[520px]">
        <div onTransitionEnd={finishLoop} className={`absolute inset-0 flex ${transitionEnabled ? "transition-transform duration-700 ease-in-out" : ""}`} style={{ transform: `translateX(-${active * 100}%)` }} aria-live="polite">
            {[...slides, slides[0]].map((slide, index) => <div key={`${slide.eyebrow}-${index}`} className="relative h-full min-h-[440px] w-full shrink-0 md:min-h-[520px]">
                <img src={slide.image} alt={slide.alt} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#061c2b]/95 via-[#061c2b]/70 to-[#061c2b]/15" />
                <div className="relative flex min-h-[440px] items-center px-7 py-14 sm:px-12 md:min-h-[520px] md:px-16 md:py-20">
                    <div className="max-w-[700px] text-white">
                        <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em] text-cyan-200"><span className="h-px w-9 bg-cyan-300" />{slide.eyebrow}</p>
                        <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-.04em] sm:text-5xl md:text-[64px]">{slide.title}</h1>
                        <p className="mt-5 max-w-[560px] text-base leading-7 text-slate-200 sm:text-lg">{slide.description}</p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link className="btn-primary !rounded-lg !bg-cyan-600 !px-5 !py-3.5 text-sm hover:!bg-cyan-500" href={index === 0 ? "/products" : index === 1 || index === 2 ? "/industries" : "/products"}>Explore solutions <ArrowRight className="ml-2" size={17} /></Link>
                            <Link className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#082b40]" href="/inquiry">Talk to an expert <ArrowUpRight size={17} /></Link>
                        </div>
                    </div>
                </div>
            </div>)}
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
            {slides.map((slide, index) => <button key={slide.eyebrow} aria-label={`Go to slide ${index + 1}`} aria-current={active % slides.length === index} onClick={() => { setTransitionEnabled(true); setActive(index); }} className={`h-1.5 rounded-full transition-all ${active % slides.length === index ? "w-9 bg-cyan-300" : "w-3 bg-white/60 hover:bg-white"}`} />)}
        </div>
       </div>
      </div>
    </section>;
}
