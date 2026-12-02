import { useRef } from "react";
import { ToolsetCard } from "../../../components/HalamanDetilSkillset/ToolsetCard";

export function ToolsetSection({ skillset }) {
    const headingRef = useRef(null);

    return (
        <section className="px-4 md:px-8 flex flex-col gap-8">
            <h2 className="text-[32px] font-medium text-white/50" ref={headingRef}>Toolset</h2>
            <div className="flex w-fit flex-wrap">
                {skillset.toolsets.map((toolset) => (
                    <ToolsetCard key={toolset.text} toolset={toolset} />
                ))}
            </div>
        </section>
    )
}