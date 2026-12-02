import { SertifikatCard } from "../../../components/HalamanTentang/SertifikatSection/SertifikatCard"
import { certifications } from "../../../../constants"

export function SertifikatSection() {
    return (
        <section className="relative bg-black px-4 md:px-8 py-32 flex flex-col gap-16 select-none">
            <h2 className="text-[64px] md:text-9xl w-1/2 leading-none">Koleksi Sertifikat</h2>
            <div className="md:w-1/2 md:self-end border-t border-white/15">
                {certifications.map((certificate) => (
                    <SertifikatCard key={certificate.name} certificate={certificate} />
                ))}

            </div>
        </section>
    )
}