import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { SplitText } from "gsap/all";
import gsap from "gsap";

export function SkillsetScopeSection({ skillset }) {
    return (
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
    )
}