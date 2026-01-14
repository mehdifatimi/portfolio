"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const projects = [
    {
        index: "01",
        title: "Rihtac",
        description: "A modern web platform for Rihtac services, featuring responsive design and optimized user experience.",
        stack: ["Next.js", "Tailwind CSS", "TypeScript"],
        demo: "https://rihtac.com",
        image: "/project1.png",
        color: "emerald"
    },
    {
        index: "02",
        title: "Mahtaaj",
        description: "E-commerce platform for Mahtaaj, delivering seamless shopping experience with modern web technologies.",
        stack: ["React", "Node.js", "MongoDB"],
        demo: "https://mahtaaj.com",
        image: "/project2.png",
        color: "rose"
    },
    {
        index: "03",
        title: "Zelij Marocain",
        description: "Showcase website for traditional Moroccan zelij craftsmanship with elegant design and rich imagery.",
        stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
        demo: "https://zelijmarocain.com",
        image: "/project3.png",
        color: "blue"
    },
    {
        index: "04",
        title: "Waoo Tapis",
        description: "Online carpet store featuring beautiful product galleries and streamlined checkout process.",
        stack: ["React", "Stripe", "Tailwind CSS"],
        demo: "https://waootapis.com",
        image: "/project4.png",
        color: "emerald"
    },
    {
        index: "05",
        title: "Frach Dark",
        description: "Modern dark-themed website for Frach Dark brand with sleek animations and premium feel.",
        stack: ["Next.js", "GSAP", "Tailwind CSS"],
        demo: "https://frachdark.com",
        image: "/project5.png",
        color: "rose"
    },
    {
        index: "06",
        title: "Herbes Jabal Toubkal",
        description: "Natural herbs e-commerce platform showcasing organic products from Toubkal mountain region.",
        stack: ["WordPress", "WooCommerce", "Custom Theme"],
        demo: "https://herbesjabaltoubkal.com",
        image: "/project6.png",
        color: "blue"
    },
    {
        index: "07",
        title: "Mokhliss Physiotherapy",
        description: "Professional physiotherapy clinic website with appointment booking and service information.",
        stack: ["Next.js", "Tailwind CSS", "Calendly API"],
        demo: "https://mokhlissphysiotherapy.com",
        image: "/project7.png",
        color: "emerald"
    },
    {
        index: "08",
        title: "Taw10",
        description: "Innovative platform for Taw10 services with modern UI/UX and responsive design.",
        stack: ["React", "Firebase", "Material UI"],
        demo: "https://taw10.com",
        image: "/project8.png",
        color: "rose"
    }
]

export function Projects() {
    return (
        <section id="projects" className="container max-w-screen-2xl py-24 md:py-32">
            <div className="space-y-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-slate-900 dark:text-white">
                        Featured <span className="text-emerald-500 dark:text-emerald-400">Projects</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        A showcase of websites I've built for various clients and businesses.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            {/* Project Image Area */}
                            <div className="flex-1 w-full relative group">
                                <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
                                <div className="relative aspect-video w-full bg-slate-800 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700/50 shadow-2xl">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>

                            {/* Project Info Area */}
                            <div className="flex-1 space-y-6">
                                <span className="text-5xl font-bold text-slate-300 dark:text-slate-800 selection:bg-emerald-500/30">
                                    {project.index}
                                </span>

                                <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{project.title}</h3>

                                <p className="text-slate-700 dark:text-slate-400 text-lg leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-3">
                                    {project.stack.map((tech, i) => (
                                        <span key={i} className="text-emerald-600 dark:text-emerald-400 text-sm font-medium font-mono">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-6 pt-4">
                                    <Link href={project.demo} target="_blank" className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-all hover:scale-105 shadow-lg shadow-emerald-500/20">
                                        <span>Visit Website</span>
                                        <ArrowUpRight className="h-5 w-5" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
