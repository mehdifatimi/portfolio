"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
    return (
        <section className="container flex min-h-[calc(100vh)] max-w-screen-2xl flex-col items-center justify-center space-y-10 py-24 text-center relative overflow-hidden">

            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] -z-10" />

            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
            >
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-[3px] bg-gradient-to-tr from-emerald-400 to-emerald-600 animate-glow">
                    <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden relative flex items-center justify-center">
                        <Image
                            src="/hero-avatar.png"
                            alt="Profile Avatar"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </motion.div>

            <div className="space-y-4 max-w-3xl">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-emerald-500 font-medium tracking-wide uppercase text-sm"
                >
                    Full Stack Developer
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col items-center justify-center pt-6"
                >
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mb-2">Hi, I&apos;m</span>
                    <span className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 pb-2">
                        El Fatimy El Mehdi
                    </span>
                </motion.h1>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-2xl md:text-4xl font-bold text-slate-400"
                >
                    Building digital experiences.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mx-auto max-w-[600px] text-slate-400 md:text-xl leading-relaxed"
                >
                    I&apos;m a Full Stack Developer specialized in building exceptional digital experiences.
                    Currently tailored towards <span className="text-emerald-400">Next.js</span> and <span className="text-emerald-400">Tailwind CSS</span>.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
            >
                <Link
                    href="/resume.pdf"
                    target="_blank"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-500 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:scale-105 hover:shadow-emerald-500/40"
                >
                    Download CV <Download className="ml-2 h-4 w-4" />
                </Link>
                <Link
                    href="#contact"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-rose-500/50 bg-transparent px-8 text-sm font-semibold text-rose-400 shadow-sm transition-all hover:bg-rose-500/10 hover:border-rose-500 hover:text-rose-500"
                >
                    Contact Me <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex gap-6 mt-12"
            >
                {[Github, Linkedin, Mail].map((Icon, i) => (
                    <Link key={i} href="#" className="text-slate-500 hover:text-emerald-400 transition-colors transform hover:scale-110">
                        <Icon className="h-6 w-6" />
                    </Link>
                ))}
            </motion.div>
        </section >
    )
}
