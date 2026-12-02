import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Button } from '../../../components/Button'
import { ProjectCard } from '../../../components/HalamanBeranda/ProjectCard'
import { Badge } from '../../../components/Badge'
import { featuredProjects } from '../../../../constants/index'
import { useNavigate } from 'react-router'
import { useMediaQuery } from 'react-responsive'
import { useRef } from 'react'
import { SplitText } from 'gsap/all'

export function KaryaSection() {
    const navigate = useNavigate();

    const sectionRef = useRef();
    const headingRef = useRef();
    const featuredProjectContainerRef = useRef();
    const topWorkPicRef = useRef();

    const isMobile = useMediaQuery({ maxWidth: 767 });

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)"
        }, () => {
            const headingSplit = SplitText.create(headingRef.current, { type: "words, lines", mask: "lines" });
            headingSplit.masks.forEach((mask) => mask.classList.add("pb-2", "pr-4"));

            gsap.from(headingSplit.words, {
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: 'top 80%'
                },
                yPercent: 100,
                duration: 1.2,
                ease: 'circ.inOut',
                stagger: 0.1
            })

            gsap.from(featuredProjectContainerRef.current, {
                scrollTrigger: {
                    trigger: featuredProjectContainerRef.current,
                    start: 'top 80%'
                },
                clipPath: 'inset(0% 50% 0 50%)',
                duration: 1.2,
                ease: 'circ.inOut',
                stagger: 0.1
            })

            gsap.from(topWorkPicRef.current, {
                scrollTrigger: {
                    trigger: topWorkPicRef.current,
                    scrub: true,
                    start: "top bottom",
                    end: "bottom bottom"
                },
                opacity: 0.1
            })

            gsap.fromTo(topWorkPicRef.current,
                { y: -100 },
                {
                    scrollTrigger: {
                        trigger: topWorkPicRef.current,
                        scrub: true,
                        start: "top bottom",
                        end: "bottom top"
                    },
                    y: 100,
                    ease: 'none'
                }
            )

            return () => headingSplit.revert()
        })
    })

    return (
        <>
            <section className="flex flex-col justify-center items-center gap-4 mb-64" ref={sectionRef}>
                <h2 className="text-[96px] md:text-[256px] font-medium leading-[80%] md:leading-none" ref={headingRef}>Karya <span className="font-crimson-text italic">Terbaik</span> <span className="text-white/50">©</span></h2>
                <div className="p-4 pb-0 w-full h-screen md:h-[125vh]">
                    <div className="relative w-full h-full overflow-hidden rounded-sm" ref={featuredProjectContainerRef} onClick={() => {
                        if (!isMobile) return;

                        return navigate(`/works/${featuredProjects[0].slug}`);
                    }}>
                        <img src={featuredProjects[0].img[0]} alt="" className="w-full h-full object-cover scale-125" ref={topWorkPicRef} />
                        <div className="absolute inset-0 w-full z-10 px-8 py-8 md:py-16 flex flex-col md:flex-row justify-end md:justify-between md:items-end gap-8 md:gap-16">
                            <div id="top-work-left" className="flex flex-col gap-4">
                                <h2 className="text-[64px] md:text-9xl">{featuredProjects[0].title}</h2>
                                <div className="flex gap-2 flex-wrap">
                                    {featuredProjects[0].tags.map((tag) => (
                                        <Badge key={tag} className="bg-black/15 whitespace-nowrap">{tag}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div id="top-work-right" className="w-auto md:w-xl flex flex-col gap-4 items-start md:items-end">
                                <p className="text-lg text-justify md:text-right">{featuredProjects[0].description}</p>
                                {!isMobile && <Button id="about-button" variant="primary" onClick={() => navigate(`/works/${featuredProjects[0].slug}`)}>Pelajari Lebih Lanjut</Button>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row items-start gap-4 px-4">
                    {featuredProjects.map((project, index) => {
                        if (index < 1) return;
                        if (index === 1) return <ProjectCard key={project.title} project={project} className="md:h-screen" onClick={() => navigate(`/works/${project.slug}`)} />
                        if (index === 2) return <ProjectCard key={project.title} project={project} className="h-[75vh]" onClick={() => navigate(`/works/${project.slug}`)} />
                    })}
                </div>
            </section>
        </>

    )
}