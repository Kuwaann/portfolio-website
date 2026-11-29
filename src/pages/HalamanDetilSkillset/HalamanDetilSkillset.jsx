import { Navbar } from "../../components/Navbar"
import { Footer } from "../../components/Footer"
import { useParams } from "react-router";
import { skillsets } from "../../../constants";
import { HeroSection } from "./components/HeroSection";
import { SkillsetScopeSection } from "./components/SkillsetScopeSection";
import { ToolsetSection } from "./components/ToolsetSection";
import { RelevantProjectsSection } from "./components/RelevantProjectsSection";
import { projects } from "../../../constants";

export function HalamanDetilSkillset() {
    const { slug } = useParams();

    const skillset = skillsets.find((skillset) => skillset.slug === slug);
    if (!skillset) return null;

    const relevantProjects = projects.filter((project) => project.tags.includes(skillset.name))

    return (
        <>
            <Navbar />
            <main className="select-none flex flex-col gap-32">
                <HeroSection skillset={skillset} />
                <SkillsetScopeSection skillset={skillset} />
                <ToolsetSection skillset={skillset} />
                {relevantProjects.length !== 0 && (
                    <RelevantProjectsSection relevantProjects={relevantProjects} />
                )}
            </main>
            <Footer />
        </>
    )
}