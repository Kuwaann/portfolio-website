/* eslint-disable react-refresh/only-export-components */
import Placeholder from '../src/assets/imgplaceholder.jpg'
import Placeholder2 from '../src/assets/imgplaceholder2.jpg'
import Process1 from '../src/assets/HalamanBeranda/ProsesSection/1.jpg'
import Process2 from '../src/assets/HalamanBeranda/ProsesSection/2.jpg'
import Process3 from '../src/assets/HalamanBeranda/ProsesSection/3.jpg'
import Process4 from '../src/assets/HalamanBeranda/ProsesSection/4.jpg'
import Process5 from '../src/assets/HalamanBeranda/ProsesSection/5.jpg'
import { slugify } from '../src/lib/utils'
import {
    SiReact,
    SiTailwindcss,
    SiJavascript,
    SiHtml5,
    SiPhp,
    SiLaravel,
    SiCss,
    SiFigma,
    SiFramer,
    SiMiro,
    SiNotion,
    SiDavinciresolve
} from "react-icons/si";
import {
    TbBrandAdobePhotoshop,
    TbBrandAdobeIllustrator,
    TbBrandAdobePremiere,
    TbBrandAdobeAfterEffect
} from "react-icons/tb";

const CanvaIcon = ({ size = 64, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.32 14.86c-1.28.32-2.58.42-3.87.31-2.51-.23-4.32-1.81-4.7-4.14-.37-2.31.81-4.52 2.94-5.51 1.7-.79 3.65-.63 5.2.43-.37.49-.77.96-1.18 1.41-.98-.67-2.22-.84-3.33-.45-1.42.5-2.26 1.88-2.07 3.4.19 1.5 1.41 2.65 2.91 2.76 1.08.08 2.14-.23 3.05-.85.34.88.7 1.75 1.05 2.64z" />
    </svg>
);

const CapcutIcon = ({ size = 64, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4 6.5C4 5.67 4.67 5 5.5 5h13c.83 0 1.5.67 1.5 1.5v1.2c0 .4-.16.78-.44 1.06L14.8 12l4.76 3.24c.28.28.44.66.44 1.06v1.2c0 .83-.67 1.5-1.5 1.5h-13c-.83 0-1.5-.67-1.5-1.5v-1.2c0-.4.16-.78.44-1.06L9.2 12 4.44 8.76C4.16 8.48 4 8.1 4 7.7V6.5zm3.2 2L11.5 12l-4.3 3.5h9.6l-4.3-3.5 4.3-3.5H7.2z" />
    </svg>
);

const skillsets = [
    {
        name: 'Pengembangan Web',
        slug: slugify('Pengembangan Web'),
        skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Tailwind CSS', 'React.js'],
        description: 'Membangun website yang cepat, responsif, dan terstruktur dengan standar kode yang bersih serta terukur. Berfokus pada perpaduan performa teknis, aksesibilitas, dan interaktivitas yang mulus untuk memastikan platform digital Anda berfungsi optimal di setiap perangkat dan siap mendukung pertumbuhan bisnis.',
        toolsets: [
            {
                logo: <SiHtml5 size={64} className="mix-blend-difference" />,
                text: 'HTML'
            },
            {
                logo: <SiCss size={64} className="mix-blend-difference" />,
                text: 'CSS'
            },
            {
                logo: <SiJavascript size={64} className="mix-blend-difference" />,
                text: 'JavaScript'
            },
            {
                logo: <SiPhp size={64} className="mix-blend-difference" />,
                text: 'PHP'
            },
            {
                logo: <SiLaravel size={64} className="mix-blend-difference" />,
                text: 'Laravel'
            },
            {
                logo: <SiTailwindcss size={64} className="mix-blend-difference" />,
                text: 'Tailwind CSS'
            },
            {
                logo: <SiReact size={64} className="mix-blend-difference" />,
                text: 'React.js'
            },
        ]
    },
    {
        name: 'Desain UI/UX',
        slug: slugify('Desain UI UX'),
        skills: ['Figma', 'UX Research', 'UI Design', 'Design Systems', 'Wireframing & Prototyping'],
        description: 'Merancang antarmuka digital yang intuitif dan berpusat pada kenyamanan pengguna (user-centered). Menggabungkan riset kebutuhan, struktur alur yang logis, hingga design system yang konsisten untuk menghasilkan produk yang tidak hanya memikat secara visual, tetapi juga nyaman dan mudah digunakan.',
        toolsets: [
            {
                logo: <SiFigma size={64} className="mix-blend-difference" />,
                text: 'Figma'
            },
            {
                logo: <SiMiro size={64} className="mix-blend-difference" />,
                text: 'Miro'
            },
            {
                logo: <SiFramer size={64} className="mix-blend-difference" />,
                text: 'Framer'
            },
            {
                logo: <SiNotion size={64} className="mix-blend-difference" />,
                text: 'Notion'
            },
        ]
    },
    {
        name: 'Desain Grafis',
        slug: slugify('Desain Grafis'),
        skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Figma'],
        description: 'Menciptakan identitas visual dan aset grafis yang kuat, komunikatif, dan berkarakter. Memperhatikan hierarki tipografi, harmoni warna, dan presisi tata letak agar pesan serta nilai brand Anda tersampaikan secara jelas, profesional, dan berkesan bagi audiens.',
        toolsets: [
            {
                logo: <TbBrandAdobePhotoshop size={64} className="mix-blend-difference" />,
                text: 'Photoshop'
            },
            {
                logo: <TbBrandAdobeIllustrator size={64} className="mix-blend-difference" />,
                text: 'Illustrator'
            },
            {
                logo: <SiFigma size={64} className="mix-blend-difference" />,
                text: 'Figma'
            },
            {
                logo: <CanvaIcon size={64} className="mix-blend-difference" />,
                text: 'Canva'
            },
        ]
    },
    {
        name: 'Video Editing',
        slug: slugify('Video Editing'),
        skills: ['Adobe Premiere Pro', 'Capcut'],
        description: 'Mengolah rekaman visual menjadi narasi yang dinamis, berirama, dan memikat. Mengoptimalkan pacing ritmis, pemilihan audio yang selaras, serta penyesuaian visual yang presisi untuk menghasilkan video yang mampu menarik perhatian dan meningkatkan engagement audiens.',
        toolsets: [
            {
                logo: <TbBrandAdobePremiere size={64} className="mix-blend-difference" />,
                text: 'Premiere Pro'
            },
            {
                logo: <TbBrandAdobeAfterEffect size={64} className="mix-blend-difference" />,
                text: 'After Effects'
            },
            {
                logo: <CapcutIcon size={64} className="mix-blend-difference" />,
                text: 'CapCut'
            },
            {
                logo: <SiDavinciresolve size={64} className="mix-blend-difference" />,
                text: 'DaVinci'
            },
        ]
    }
]

const processes = [
    {
        name: 'Pahami',
        description: 'Setiap proyek dimulai dengan memahami tujuan bisnis dan konteks yang melatarbelakanginya. Saya mengidentifikasi kebutuhan pengguna, masalah utama yang ingin diselesaikan, serta batasan teknis yang ada. Tahap ini menjadi fondasi agar solusi yang dirancang tidak hanya menarik secara visual, tetapi juga relevan dan terarah.',
        img: Process1
    },
    {
        name: 'Susun',
        description: 'Setelah insight terkumpul, saya menyusun struktur yang solid. Mulai dari arsitektur informasi, alur interaksi, hingga kerangka sistem desain. Fokus saya adalah menciptakan pengalaman yang intuitif, terstruktur, dan mudah dipahami oleh pengguna.',
        img: Process2
    },
    {
        name: 'Desain',
        description: 'Di tahap ini, struktur diterjemahkan menjadi visual. Saya merancang antarmuka dengan pendekatan yang presisi — memperhatikan tipografi, grid, warna, dan hierarki. Setiap elemen memiliki tujuan, dan setiap detail dirancang untuk memperkuat pengalaman.',
        img: Process3
    },
    {
        name: 'Bangun',
        description: 'Desain kemudian diimplementasikan menjadi produk yang berjalan. Saya mengembangkan dengan fokus pada performa, kebersihan kode, serta kualitas interaksi. Animasi dan transisi dirancang agar terasa natural dan mendukung fungsi, bukan sekadar dekorasi.',
        img: Process4
    },
    {
        name: 'Sempurnakan',
        description: 'Sebelum diluncurkan, saya melakukan pengujian dan evaluasi menyeluruh. Feedback dianalisis, detail diperbaiki, dan performa dioptimalkan. Bagi saya, kualitas tercapai saat pengalaman terasa halus, konsisten, dan benar-benar siap digunakan.',
        img: Process5
    }
]

const projects = [
    {
        title: "6Packs",
        slug: slugify("6Packs"),
        client: "Self Project",
        year: 2026,
        tags: ["Pengembangan Aplikasi Mobile", "Desain UI/UX", "Flutter", "Fitness"],
        img: [Placeholder, Placeholder2, Placeholder, Placeholder2],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "Otho Metronik Landing Page",
        slug: slugify("Otho Metronik Landing Page"),
        client: "PT Otho Metronik Indonesia",
        year: 2026,
        tags: ["Pengembangan Web", "Desain UI/UX", "GSAP", "Corporate Landing Page", "Redesign"],
        img: [Placeholder2, Placeholder, Placeholder2, Placeholder],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "Petrostream",
        slug: slugify("Petrostream"),
        client: "Group Self Project",
        year: 2026,
        tags: ["Pengembangan Web", "Laravel", "React", "Shadcn", "Migas"],
        img: [Placeholder, Placeholder2, Placeholder, Placeholder2],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "Dusun Jetis Jamuskauman",
        slug: slugify("Dusun Jetis Jamuskauman"),
        client: "Dusun Jetis Jamuskauman",
        year: 2026,
        tags: ["Pengembangan Web", "Desain UI/UX", "Profil Dusun"],
        img: [Placeholder2, Placeholder, Placeholder2, Placeholder],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "Bank BKC",
        slug: slugify("Dummy Bank BKC"),
        client: "Group Self Project",
        year: 2026,
        tags: ["Pengembangan Web", "Desain UI/UX", "Laravel", "E-Banking", "Dummy"],
        img: [Placeholder, Placeholder2, Placeholder, Placeholder2],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "SPARRING",
        slug: slugify("SPARRING"),
        client: "Group Self Project",
        year: 2026,
        tags: ["Desain UI/UX", "Mobile", "Matchmaking", "Sports"],
        img: [Placeholder, Placeholder2, Placeholder, Placeholder2],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
    {
        title: "GreenMile",
        slug: slugify("GreenMile"),
        client: "UI/UX USK Manifest 2026 Competition",
        year: 2026,
        tags: ["Desain UI/UX", "Mobile", "Kesehatan Kendaraan", "Upaya Pencegahan Emisi"],
        img: [Placeholder, Placeholder2, Placeholder, Placeholder2],
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laborum, animi modi. Odit necessitatibus nemo facilis provident beatae mollitia vitae unde voluptates iusto, repellat harum illum ipsa dolore numquam aspernatur iure!"
    },
]

const achievements = {
    clients: 1,
    projects: projects.length,
    experience: 0,
    certifications: 1
}

const featuredProjects = [projects[0], projects[1], projects[3]]

const certifications = [
    {
        title: "Junior Web Programmer",
        issuingOrganization: "Lembbaga Sertifikasi Profesi Media Informatika",
        start: "04.12.2025",
        end: "04.12.2028" 
    }   
]

export {
    skillsets,
    processes,
    projects,
    achievements,
    featuredProjects,
    certifications,
    CanvaIcon,
    CapcutIcon
}
