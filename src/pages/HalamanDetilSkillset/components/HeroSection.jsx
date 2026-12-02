import { useGSAP } from "@gsap/react";
import { Button } from "../../../components/Button"
import { useNavigate } from "react-router";
import gsap from "gsap";
import { useRef } from "react";
import { SplitText } from "gsap/all";

export function HeroSection({ skillset }) {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const paragraphRef = useRef(null);

    const navigate = useNavigate();

    const words = skillset.name.trim().split(" ");
    const lastWord = words.pop();
    const firstWords = words.join(" ");

    // useGSAP(() => {
    //     const headingSplit = SplitText.create(headingRef.current, { type: "words, lines", mask: "lines" });
    //     headingSplit.masks.forEach((mask) => mask.classList.add("pr-1"));

    //     const paragraphSplit = SplitText.create(paragraphRef.current, { type: "words, lines", mask: "lines" });
    //     paragraphSplit.masks.forEach((mask) => mask.classList.add("pr-1"));

    //     const timeline = gsap.timeline();

    //     timeline.from(headingSplit.words, {
    //         yPercent: 125,
    //         duration: 1.5,
    //         stagger: 0.1,
    //         ease: 'circ.inOut'
    //     }).from(paragraphSplit.lines, {
    //         yPercent: 125,
    //         duration: 1.5,
    //         stagger: 0.1,
    //         ease: 'circ.inOut'
    //     }, "<30%")
    // }, { scope: sectionRef })

    return (
        <section className="px-4 md:px-8 pt-32" ref={sectionRef}>
            <div className="grid grid-cols-12 gap-y-16">
                <h1 className="text-[60px] leading-[0.75] md:text-[256px] font-medium col-start-1 -col-end-1" ref={headingRef}>
                    {firstWords}
                    {" "}
                    <span className="font-crimson-text italic">{lastWord}</span>
                </h1>
                <div className="col-start-1 md:col-start-7 -col-end-1 flex flex-col gap-8">
                    <p className="text-xs md:text-2xl text-justify max-w-md" ref={paragraphRef}>{skillset.description}</p>
                    <Button variant="secondary" onClick={() => navigate('/contact')}>Mulai Sebuah Proyek</Button>
                </div>
            </div>
        </section>
    )
}