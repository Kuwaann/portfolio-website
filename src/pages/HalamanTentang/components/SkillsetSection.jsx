import { Button } from "../../../components/Button"
import { useNavigate } from "react-router"
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";

export function SkillsetSection() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    
    const navigate = useNavigate();
    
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
        <section className="relative bg-black px-4 md:px-8 py-32 flex flex-col gap-16 select-none"  ref={sectionRef}>
            <h2 className="text-[64px] md:text-9xl w-full md:w-1/2 leading-none" ref={headingRef}>Layanan Saya</h2>
            <div className="flex flex-col md:flex-row rounded-3xl border border-white/15 overflow-hidden">
                <div className="contact-card flex-1 flex flex-col justify-between gap-16 p-8">
                    <div className="flex flex-col justify-between gap-4">
                        <h3 className="text-lg">Pengembangan Web</h3>
                        <p className="text-white/50 justify">Membangun website yang cepat, responsif, dan terstruktur dengan standar kode yang bersih serta terukur. Berfokus pada perpaduan performa teknis, aksesibilitas, dan interaktivitas yang mulus untuk memastikan platform digital Anda berfungsi optimal di setiap perangkat dan siap mendukung pertumbuhan bisnis.</p>
                    </div>
                    <Button variant="secondary" onClick={() => navigate('/services/pengembangan-web')}>Pelajari Lebih Lanjut</Button>
                </div>
                <div className="contact-card flex-1 flex flex-col justify-between gap-16 p-8 border-t md:border-t-0 md:border-l border-white/15">
                    <div className="flex flex-col justify-between gap-4">
                        <h3 className="text-lg">Desain UI/UX</h3>
                        <p className="text-white/50 justify">Merancang antarmuka digital yang intuitif dan berpusat pada kenyamanan pengguna (user-centered). Menggabungkan riset kebutuhan, struktur alur yang logis, hingga design system yang konsisten untuk menghasilkan produk yang tidak hanya memikat secara visual, tetapi juga nyaman dan mudah digunakan.</p>
                    </div>
                    <Button variant="secondary" onClick={() => navigate('/services/desain-ui-ux')}>Pelajari Lebih Lanjut</Button>
                </div>
                <div className="contact-card flex-1 flex flex-col justify-between  gap-16 p-8 border-t md:border-t-0 md:border-l border-white/15">
                    <div className="flex flex-col justify-between gap-4">
                        <h3 className="text-lg">Desain Grafis</h3>
                        <p className="text-white/50 justify">Menciptakan identitas visual dan aset grafis yang kuat, komunikatif, dan berkarakter. Memperhatikan hierarki tipografi, harmoni warna, dan presisi tata letak agar pesan serta nilai brand Anda tersampaikan secara jelas, profesional, dan berkesan bagi audiens.</p>
                    </div>
                    <Button variant="secondary" onClick={() => navigate('/services/desain-grafis')}>Pelajari Lebih Lanjut</Button>
                </div>
                <div className="contact-card flex-1 flex flex-col justify-between gap-16 p-8 border-t md:border-t-0 md:border-l border-white/15">
                    <div className="flex flex-col justify-between gap-4">
                        <h3 className="text-lg">Video Editing</h3>
                        <p className="text-white/50 justify">Mengolah rekaman visual menjadi narasi yang dinamis, berirama, dan memikat. Mengoptimalkan pacing ritmis, pemilihan audio yang selaras, serta penyesuaian visual yang presisi untuk menghasilkan video yang mampu menarik perhatian dan meningkatkan engagement audiens.</p>
                    </div>
                    <Button variant="secondary" onClick={() => navigate('/services/video-editing')}>Pelajari Lebih Lanjut</Button>
                </div>
            </div>
        </section>
    )
}