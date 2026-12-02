import { MenuIcon } from "lucide-react";
import { Button } from "./Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { SplitText } from "gsap/all";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navbarRef = useRef(null);
    const navbarMenuItemRef = useRef([]);
    const navbarMenuItemSplitRef = useRef([]);

    const navigate = useNavigate();

    const { contextSafe } = useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)"
        }, () => {
            navbarMenuItemSplitRef.current.forEach((split) => split?.revert());
            navbarMenuItemSplitRef.current = navbarMenuItemRef.current
                .filter(Boolean)
                .map((item) => SplitText.create(item, { type: "chars" }));

            const allChars = navbarMenuItemSplitRef.current.flatMap((split) => split.chars);

            gsap.set('#navbar-menu', {
                clipPath: "inset(0% 0% 100% 0%)",
                pointerEvents: 'none'
            });

            gsap.set('#navbar-background', {
                opacity: 0,
                pointerEvents: 'none'
            });

            gsap.set(allChars, {
                yPercent: 100,
                opacity: 0
            });

            return () => {
                navbarMenuItemSplitRef.current.forEach((split) => split?.revert());
            };
        });
    }, { scope: navbarRef });

    const handleOpenMenu = () => {
        contextSafe(() => {
            setIsOpen(true);

            const allChars = navbarMenuItemSplitRef.current.flatMap((split) => split.chars);

            const timeline = gsap.timeline({
                defaults: { overwrite: 'auto' }
            });

            timeline.to('#navbar-menu', {
                clipPath: "inset(0% 0% 0% 0%)",
                pointerEvents: 'auto',
                ease: 'circ.inOut'
            }, 0)
                .to('#navbar-background', {
                    opacity: 1,
                    pointerEvents: 'auto'
                }, 0)
                .to(allChars, {
                    yPercent: 0,
                    duration: 0.6,
                    opacity: 1,
                    stagger: 0.03,
                    ease: 'power3.out'
                }, 0);
        })();
    };

    const handleCloseMenu = () => {
        contextSafe(() => {
            setIsOpen(false);

            const allChars = navbarMenuItemSplitRef.current.flatMap((split) => split.chars);

            const timeline = gsap.timeline({
                defaults: { overwrite: 'auto' }
            });

            timeline.to('#navbar-menu', {
                clipPath: "inset(0% 0% 100% 0%)",
                pointerEvents: 'none',
                ease: 'circ.inOut'
            }, 0).to(allChars, {
                yPercent: 100,
                opacity: 0,
                duration: 0.3,
                stagger: 0.01,
                ease: 'power2.in'
            }, 0)
                .to('#navbar-background', {
                    opacity: 0,
                    pointerEvents: 'none'
                }, 0);
        })();
    };

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }, [isOpen]);

    return (
        <nav ref={navbarRef} className="fixed w-full flex justify-center z-60">
            <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-4 rounded-2xl bg-black/75 md:pl-4 backdrop-blur-md px-4 py-2 md:px-0 md:py-0">
                <button className="flex gap-4 justify-center items-center cursor-pointer" onClick={handleOpenMenu}>
                    <MenuIcon />
                    <span className="font-semibold text-lg">Menu</span>
                </button>
                <Button className="rounded-2xl bg-primary-gradient hidden md:block" onClick={() => navigate('/contact')}>Kontak</Button>
            </div>
            <div id="navbar-menu" className="absolute top-0 bg-primary-gradient py-8 z-60 w-full h-screen md:h-auto shadow-2xl flex flex-col">
                <div className="relative flex flex-col-reverse flex-1 justify-center items-center md:flex-row border-y border-y-black/25 py-16 md:py-32 gap-8 md:gap-0">
                    <ul className="flex flex-col md:flex-row items-center justify-center gap-8 overflow-hidden md:absolute inset-0">
                        <li className="navbar-menu-item text-black text-7xl font-semibold overflow-hidden cursor-pointer p-1" ref={(el) => navbarMenuItemRef.current[0] = el} onClick={() => { handleCloseMenu(); navigate("/"); }}>beranda</li>
                        <li className="navbar-menu-item text-black text-7xl font-semibold overflow-hidden cursor-pointer p-1" ref={(el) => navbarMenuItemRef.current[1] = el} onClick={() => { handleCloseMenu(); navigate("/about"); }}>tentang</li>
                        <li className="navbar-menu-item text-black text-7xl font-semibold overflow-hidden cursor-pointer p-1" ref={(el) => navbarMenuItemRef.current[2] = el} onClick={() => { handleCloseMenu(); navigate("/works"); }}>karya</li>
                        <li className="navbar-menu-item text-black text-7xl font-semibold overflow-hidden cursor-pointer p-1 md:hidden" ref={(el) => navbarMenuItemRef.current[3] = el} onClick={() => { handleCloseMenu(); navigate("/contact"); }}>kontak</li>
                    </ul>
                    <div className="flex items-start static md:absolute top-0 bottom-0 right-0">
                        <button className="h-full text-black font-semibold text-8xl cursor-pointer" onClick={handleCloseMenu}>[X]</button>
                    </div>
                </div>
            </div>
            <div id="navbar-background" className="h-screen w-full bg-black/50 fixed opacity-0 z-40" onClick={handleCloseMenu}>
            </div>
        </nav>
    );
}
