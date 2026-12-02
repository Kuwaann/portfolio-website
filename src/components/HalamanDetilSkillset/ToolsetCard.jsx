import { useRef } from "react"
import gsap from "gsap";

export function ToolsetCard({ toolset }) {
    const textRef = useRef();

    const handleMouseEnter = () => {
        gsap.set(textRef.current, {
            yPercent: 100,
            opacity: 0,
        })

        gsap.to(textRef.current, {
            yPercent: 0,
            opacity: 1,
            ease: 'circ.inOut'
        })
    }

    const handleMouseLeave = () => {
        gsap.set(textRef.current, {
            yPercent: 0,
            opacity: 1,
        })

        gsap.to(textRef.current, {
            yPercent: 100,
            duration: 1.1,
            opacity: 0,
            ease: 'circ.inOut'
        })
    };

    return (
        <div className="relative border border-white/15 p-8 md:p-16 flex flex-col items-center justify-center aspect-square hover:bg-white transition-all duration-500 ease-in-out cursor-pointer" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            { toolset.logo }
            <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center overflow-hidden">
                <span className="text-white mix-blend-difference opacity-0 overflow-hidden px-2" ref={textRef}>{toolset.text}</span>
            </div>
        </div>
    )
}