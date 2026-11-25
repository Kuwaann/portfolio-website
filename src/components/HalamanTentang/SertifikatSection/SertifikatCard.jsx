import gsap from "gsap";
import { useRef } from "react"

export function SertifikatCard({ certificate }) {
    const cardRef = useRef();
    const underlineRef = useRef();

    const handleMouseEnter = () => {
        gsap.set(underlineRef.current, { transformOrigin: "left" });
        gsap.to(underlineRef.current, {
            scaleX: 1,
            duration: 0.6,
            ease: "circ.inOut",
            overwrite: "auto"
        })
    }

    const handleMouseLeave = () => {
        gsap.set(underlineRef.current, { transformOrigin: "right" });
        gsap.fromTo(underlineRef.current, {
            scaleX: 1,
            duration: 0.6,
            ease: "circ.inOut",
            overwrite: "auto"
        }, {
            scaleX: 0,
            duration: 0.6,
            ease: "circ.inOut",
            overwrite: "auto"
        })
    }

    return (
        <article className="flex flex-col gap-2 border-b border-white/15 py-4 group" ref={cardRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <div className="flex justify-between items-center">
                <div className="relative">
                    <h3 className="text-4xl">{certificate.title}</h3>
                    <div className="translate-y-1 absolute bottom-0 w-full scale-x-0 h-px bg-[#95FF00] origin-left" ref={underlineRef} />
                </div>
                <time className="text-xs md:text-lg text-white/50 group-hover:text-white/75 transition duration-700">
                    {certificate.start}
                    {certificate.end && (
                        <>
                            <span>-</span>
                            {certificate.end}
                        </>
                    )}
                </time>

            </div>
            <p className="text-xs md:text-lg text-white/50">{certificate.issuingOrganization}</p>
        </article>
    )
}