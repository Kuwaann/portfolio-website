import { SertifikatCard } from "../../../components/HalamanTentang/SertifikatSection/SertifikatCard"
import { certifications } from "../../../../constants"
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";

export function SertifikatSection() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    
    useGSAP(() => {
        const headingSplit = SplitText.create(headingRef.current, { type: "words, lines", mask: "lines" });
        headingSplit.masks.forEach((mask) => mask.classList.add("pb-2", "pr-2"));

        gsap.from(headingSplit.words, {
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: 'top 65%',
                },
                yPercent: 100,
                duration: 0.8,
                stagger: 0.1,
                ease: 'circ.inOut'
            })
    }, { scope: sectionRef })

    return (
        <section className="relative bg-black px-4 md:px-8 py-32 flex flex-col gap-16 select-none" ref={sectionRef}>
            <h2 className="text-[64px] md:text-9xl w-full md:w-1/2 leading-none" ref={headingRef}>Koleksi Sertifikat</h2>
            <div className="md:w-1/2 md:self-end border-t border-white/15">
                {certifications.map((certificate) => (
                    <SertifikatCard key={certificate.title} certificate={certificate} />
                ))}

            </div>
        </section>
    )
}