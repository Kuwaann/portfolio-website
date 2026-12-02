import { ProjectCard } from "../../../components/HalamanBeranda/ProjectCard"
import { Button } from "../../../components/Button"
import { useNavigate } from "react-router";

export function RelevantProjectsSection({ relevantProjects }) {
    const navigate = useNavigate();

    return (
        <section className="px-4 md:px-8 flex flex-col gap-16">
            <div className="flex justify-between items-end">
                <h2 className="text-[64px] leading-none md:text-8xl font-medium">Karya Relevan</h2>
                <Button variant="secondary" onClick={() => navigate('/works')}>Lihat Semua Karya</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relevantProjects.map((project, index) => {
                    if (index > 2)
                        return;

                    return (
                        <div key={`${project.slug}-${index}`} className="project-card flex flex-col gap-4">
                            <ProjectCard project={project} onClick={() => navigate(`/works/${project.slug}`)} className="flex-none" />
                            <div className="flex flex-col gap-2">
                                <h2 className="text-lg font-medium">{project.title}</h2>
                                <p className="text-lg text-white/50">{project.client}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}