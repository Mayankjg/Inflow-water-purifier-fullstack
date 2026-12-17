/**
 * Homepage background video.
 * To change it, replace VIDEO_SRC below with another MP4 file path in
 * frontend/public, for example: "/videos/homepage-hero.mp4".
 */
const VIDEO_SRC = "/videos/water-dispenser-hero.mp4";
const VIDEO_POSTER = "https://images.pexels.com/videos/4111048/cold-drink-drinks-fridge-4111048.jpeg?auto=compress&dpr=1&h=750&w=1260";

export default function HeroVideo() {
    return <>
        <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={VIDEO_POSTER} aria-hidden="true">
            <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,24,37,.93)_0%,rgba(4,31,46,.76)_48%,rgba(4,31,46,.2)_100%)]" />
    </>;
}
