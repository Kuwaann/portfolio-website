import { Navbar } from "../../components/Navbar"
import { Footer } from "../../components/Footer"
import { Button } from "../../components/Button"
import { Fragment } from "react";
import { ToolsetCard } from "../../components/HalamanDetilSkillset/ToolsetCard";
import { useNavigate, useParams } from "react-router";
import { projects, skillsets } from "../../../constants";
import { ProjectCard } from "../../components/HalamanBeranda/ProjectCard"

export function HalamanDetilSkillset() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const skillset = skillsets.find((skillset) => skillset.slug === slug);
    if (!skillset) return null;

    const words = skillset.name.trim().split(" ");
    const lastWord = words.pop();
    const firstWords = words.join(" ");
    const relevantProjects = projects.filter((project) => project.tags.includes(skillset.name))

    return (
        <>
            <Navbar />
            <main className="select-none flex flex-col gap-32">
                <section className="px-4 md:px-8 pt-32">
                    <div className="grid grid-cols-12 gap-y-16">
                        <h1 className="text-[64px] leading-[0.75] md:text-[256px] font-medium col-start-1 -col-end-1">
                            {firstWords}
                            {" "}
                            <span className="font-crimson-text italic">{lastWord}</span>
                        </h1>
                        <div className="col-start-7 -col-end-1 flex flex-col gap-8">
                            <p className="text-xs md:text-2xl text-justify max-w-md">{skillset.description}</p>
                            <Button variant="secondary" onClick={() => navigate('/contact')}>Mulai Sebuah Proyek</Button>
                        </div>
                    </div>
                </section>
                <section className="px-4 md:px-8 flex flex-col gap-8">
                    <h2 className="text-[32px] font-medium text-white/50">Melingkupi Apa Saja?</h2>
                    <p className="text-[64px] md:text-9xl font-medium w-2/3 max-w-2/3 flex flex-wrap gap-2.5 leading-none">
                        {skillset.skills.map((skill, index) => (
                            <Fragment key={skill}>
                                <span>{skill}</span>
                                {index < skillset.skills.length - 1 && (<span className="text-[#95FF00]">/</span>)}
                            </Fragment>
                        ))}
                    </p>
                </section>
                <section className="px-4 md:px-8 flex flex-col gap-8">
                    <h2 className="text-[32px] font-medium text-white/50">Toolset</h2>
                    <div className="flex w-fit flex-wrap">
                        {skillset.toolsets.map((toolset) => (
                            <ToolsetCard key={toolset.name} toolset={toolset} />
                        ))}
                    </div>
                </section>
                {relevantProjects.length !== 0 && (
                    <section className="px-4 md:px-8 flex flex-col gap-16">
                        <div className="flex justify-between items-end">
                            <h2 className="text-[64px] leading-none md:text-8xl font-medium">Karya Relevan</h2>
                            <Button variant="secondary" onClick={() => navigate('/works')}>Lihat Semua Karya</Button>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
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
                )}
            </main>
            <Footer />
        </>
    )
}