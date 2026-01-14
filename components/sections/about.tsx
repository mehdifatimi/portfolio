"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export function About() {
    return (
        <section id="about" className="container max-w-screen-2xl py-24 md:py-32 relative">
            {/* Decorative element */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-slate-900 dark:text-white inline-flex items-center gap-3">
                        About <span className="text-emerald-400">Me</span>
                        <Sparkles className="h-8 w-8 text-emerald-400" />
                    </h2>
                </div>


                <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-8 md:p-12 shadow-lg dark:shadow-2xl relative overflow-hidden group">
                    {/* Subtle shimmer effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                    <div className="flex flex-col gap-6 text-lg text-slate-700 dark:text-slate-300 leading-relaxed relative z-10">
                        <p>
                            I&apos;m a passionate <span className="text-emerald-500 dark:text-emerald-400 font-medium">Full Stack Developer</span> with over 5 years of experience in building modern web applications.
                            I specialize in <span className="text-emerald-500 dark:text-emerald-400">JavaScript/TypeScript</span>, <span className="text-emerald-500 dark:text-emerald-400">React</span>, <span className="text-emerald-500 dark:text-emerald-400">Next.js</span>, and Node.js.
                        </p>
                        <p>
                            My journey started when I built my first website for a local business. Since then, I&apos;ve worked with startups
                            and established companies to deliver high-quality digital products.
                        </p>
                        <p>
                            When I&apos;m not coding, I enjoy contributing to open-source projects, writing technical blog posts,
                            and exploring new technologies.
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
