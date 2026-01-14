"use client"

import { motion } from "framer-motion"
import { Code2, Server, Wrench, Database, Layout, Terminal } from "lucide-react"

const skills = [
    {
        category: "Frontend",
        description: "Développement Interface Utilisateur",
        icon: <Code2 className="h-8 w-8 text-emerald-400" />,
        items: [
            { name: "HTML", color: "bg-orange-500", icon: "html" },
            { name: "CSS", color: "bg-blue-600", icon: "css" },
            { name: "JavaScript", color: "bg-yellow-400 text-black", icon: "js" },
            { name: "React JS", color: "bg-cyan-400 text-black", icon: "react" },
            { name: "Bootstrap", color: "bg-purple-600", icon: "bootstrap" },
            { name: "Tailwind", color: "bg-sky-400 text-black", icon: "tailwind" },
        ]
    },
    {
        category: "Backend",
        description: "Développement Côté Serveur",
        icon: <Server className="h-8 w-8 text-indigo-400" />,
        items: [
            { name: "Node.js", color: "bg-green-600", icon: "node" },
            { name: "PHP", color: "bg-indigo-600", icon: "php" },
            { name: "Laravel", color: "bg-red-500", icon: "laravel" },
            { name: "Python", color: "bg-blue-500", icon: "python" },
            { name: "Git & GitHub", color: "bg-slate-700", icon: "git" },
        ]
    },
    {
        category: "Base de Données",
        description: "Gestion des Données",
        icon: <Database className="h-8 w-8 text-rose-400" />,
        items: [
            { name: "MySQL", color: "bg-orange-600", icon: "mysql" },
            { name: "SQL", color: "bg-blue-600", icon: "sql" },
            { name: "MongoDB", color: "bg-green-600", icon: "mongo" },
        ]
    },
]

export function Skills() {
    return (
        <section id="skills" className="container max-w-screen-2xl py-24 md:py-32 relative">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-16"
            >
                <div className="text-center space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                        <span className="text-emerald-400">Skills</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A collection of technologies and tools I work with to build robust applications.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition-all duration-300 shadow-lg dark:shadow-xl group flex flex-col items-center text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-200 dark:border-slate-700 group-hover:border-emerald-500/50 transition-colors">
                                {skill.icon}
                            </div>

                            <h3 className="font-bold text-2xl text-slate-800 dark:text-slate-100 mb-2">{skill.category}</h3>
                            <p className="text-slate-600 dark:text-slate-500 text-sm mb-8">{skill.description}</p>

                            <div className="flex flex-wrap justify-center gap-3 w-full">
                                {skill.items.map((item, i) => (
                                    <span
                                        key={i}
                                        className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-bold text-white shadow-sm transition-transform hover:scale-105 ${item.color}`}
                                    >
                                        {/* We could add icons here if we had an icon library loaded for tech logos */}
                                        {item.name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
