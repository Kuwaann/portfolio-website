import { Button } from "../../../components/Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useNavigate } from "react-router";
import Emir1 from "../../../assets/HalamanTentang/marquee/emir1.jpg";
import Emir2 from "../../../assets/HalamanTentang/marquee/emir2.jpg";
import Emir3 from "../../../assets/HalamanTentang/marquee/emir3.jpg";
import Emir4 from "../../../assets/HalamanTentang/marquee/emir4.jpg";

export function StorySection() {
    const navigate = useNavigate();

    const sectionRef = useRef();
    const headingRef = useRef();
    const paragraphRef = useRef();
    const marqueeRef = useRef();

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)"
        }, (context) => {
            const { isMobile } = context.conditions;

            const headingSplit = SplitText.create(headingRef.current, { type: "chars, lines", mask: "lines" });
            headingSplit.masks.forEach((mask) => mask.classList.add("pb-2", "pr-2"));

            const paragraphSplit = SplitText.create(paragraphRef.current, { type: "words,lines", mask: "lines" });
            paragraphSplit.masks.forEach((mask) => mask.classList.add("pb-1", "pr-1"));

            gsap.from(headingSplit.lines, {
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: isMobile ? 'top 90%' : 'bottom bottom'
                },
                yPercent: 100,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: 'circ.inOut'
            });

            gsap.from(paragraphSplit.lines, {
                scrollTrigger: {
                    trigger: paragraphRef.current,
                    start: 'top 95%',
                    scrub: true
                },
                opacity: 0.1,
                stagger: 0.1,
                duration: 1,
                ease: 'circ.inOut'
            });

            gsap.to(marqueeRef.current, {
                xPercent: -50,
                repeat: -1,
                duration: isMobile ? 18 : 25,
                ease: 'none'
            });

            return () => {
                headingSplit.revert();
                paragraphSplit.revert();
            };
        });
    }, { scope: sectionRef });

    return (
        <section className="pt-32 pb-8 flex flex-col gap-16 md:gap-32 bg-black relative z-10" ref={sectionRef}>
            <div className="px-4 md:px-8 flex flex-col items-center md:items-end flex-1 gap-8">
                <div className="w-full flex items-center gap-8">
                    {/* <h2 className="flex-1 text-[64px] md:text-8xl text-left leading-none hyphens-auto" ref={headingRef}>Bagaimana Ini <br />Semua Dimulai</h2> */}
                    <p className="flex-1 text-xs md:text-5xl text-justify text-white w-full hyphens-auto" ref={paragraphRef}>Awalnya sih coba-coba, tapi jadi ketagihan. Jadi diawali ketika saya yang masih kecil suka mengulik server Minecraft dan suka troubleshooting secara mandiri begitu ada masalah di komputer saya. Dari situ, saya belajar banyak mengenai jaringan komputer dan lama-lama saya ingin mengulik lebih jauh di dunia teknologi informasi yang luas ini.</p>
                </div>
                <div className="flex w-full md:items-center gap-2">
                    <hr className="border border-white/15 flex-1 mr-4 hidden md:block"/>
                    <Button variant="primary" onClick={() => navigate("/works")} className="flex-1 md:flex-none">Lihat Semua Karya</Button>
                    <Button variant="secondary" onClick={() => navigate("/contact")} className="flex-1 md:flex-none">Kontak Saya</Button>
                </div>
            </div>
            <div className="overflow-hidden w-full relative flex-1">
                <div className="flex items-start flex-nowrap w-max gap-4 relative z-0" ref={marqueeRef}>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir1} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir2} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir3} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir4} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir1} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir2} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir3} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                    <div className="w-xs md:w-md aspect-video md:aspect-4/3 shrink-0 rounded-sm overflow-hidden">
                        <img src={Emir4} alt="" className="w-full h-full object-cover grayscale" />
                    </div>
                </div>
            </div>
        </section>
    );
}
