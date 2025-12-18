// components/careers/JobCard.tsx
'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

type Job = {
    id: string
    title: string
    location: string
    type: string
    team?: string
    description?: string
}

export default function JobCard({ job }: { job: Job }) {
    return (
        <Link href={`/careers/${job.id}`}
        >

            <motion.article
                layout
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="h-[180px] relative bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group p-6 hover:shadow-xl transition-shadow"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-lg md:text-xl font-bold text-white leading-tight">{job.title}</h3>
                        <p className="text-xs text-gray-300 mt-2">{job.location}</p>
                    </div>
                </div>

                <p className="text-sm text-gray-300 mt-4 line-clamp-3">{job.description}</p>

                <div className="mt-6 flex items-center justify-between cursor-pointer">
                    <div
                        className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-purple-400"
                    >
                        More Details <ArrowRight className="w-4 h-4" />
                    </div>

                    <div className="text-xs text-gray-400">{job.team}</div>
                </div>
            </motion.article></Link>
    )
}
