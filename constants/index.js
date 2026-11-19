import Placeholder from '../src/assets/imgplaceholder.jpg'
import Placeholder2 from '../src/assets/imgplaceholder2.jpg'
import Process1 from '../src/assets/HalamanBeranda/ProsesSection/1.jpg'
import Process2 from '../src/assets/HalamanBeranda/ProsesSection/2.jpg'
import Process3 from '../src/assets/HalamanBeranda/ProsesSection/3.jpg'
import Process4 from '../src/assets/HalamanBeranda/ProsesSection/4.jpg'
import Process5 from '../src/assets/HalamanBeranda/ProsesSection/5.jpg'
import { slugify } from '../src/lib/utils'

const skillsets = [
    {
        name: 'Pengembangan Web',
        skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Tailwind CSS', 'React.js']
    },
    {
        name: 'Desain UI/UX',
        skills: ['Figma', 'UX Research', 'UI Design', 'Design Systems', 'Wireframing & Prototyping']
    },
    {
        name: 'Desain Grafis',
        skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Figma']
    },
    {
        name: 'Video Editing',
        skills: ['Adobe Premiere Pro', 'Capcut']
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
    certifications: 2
}

const featuredProjects = [projects[0], projects[1], projects[3]]

export {
    skillsets,
    processes,
    projects,
    achievements,
    featuredProjects
}