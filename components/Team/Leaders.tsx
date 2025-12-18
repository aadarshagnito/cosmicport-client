'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function Leaders() {

    const leaders = [
        {
            name: 'Liwaans Amuthan',
            role: 'Founder & CEO',
            image: '/images/image8.png',
            linkedIn_url: "https://www.linkedin.com/in/liwaans"
        },
        {
            name: 'Naveen Velayudham',
            role: 'Co-Founder & Ops',
            image: '/images/image9.png', linkedIn_url: "https://www.linkedin.com/in/naveen-ts-velayudham"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0)
    const [visibleCount, setVisibleCount] = useState(4)

    useEffect(() => {
        function updateVisibleCount() {
            if (typeof window === 'undefined') return
            const w = window.innerWidth
            if (w < 768) setVisibleCount(1)
            else if (w < 1024) setVisibleCount(2)
            else setVisibleCount(4)
        }
        updateVisibleCount()
        window.addEventListener('resize', updateVisibleCount)
        return () => window.removeEventListener('resize', updateVisibleCount)
    }, [])

    const total = leaders.length
    const visibleAdvisors = Array.from({ length: visibleCount }).map((_, i) => {
        const idx = (currentIndex + i) % total
        return leaders[idx]
    })

    const rowVariants = {
        enter: (dir: 1 | -1) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
        center: { x: 0, opacity: 1 },
    }

    return (
        <section className="relative pb-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-5xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">
                        Our Leadership
                    </h2>
                    <p className="text-xl text-gray-100 max-w-2xl mx-auto">
                        From day one, our team set out with a bold mission: to revolutionize space mobility using rockets engineered for full and rapid reusability.
                    </p>
                </motion.div>

                <div className="relative flex justify-center">
                    {/* Use flex to align and center the cards */}
                    <div className="flex flex-row justify-center gap-8 mx-auto">
                        {leaders.map((leader) => (
                            <div
                                key={leader.name}
                                className="relative bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border-2 border-white/40 hover:border-purple-500/50 transition-all duration-300 group w-full sm:max-w-xs md:max-w-lg lg:max-w-lg xl:max-w-lg"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />

                                <div className="relative">
                                    <img
                                        src={leader.image}
                                        alt={leader.name}
                                        className="w-full h-72 object-cover object-top rounded-tl-2xl rounded-tr-2xl mx-auto"
                                    />

                                    <h3 className="text-xl font-bold text-white my-2 text-center">
                                        {leader.name}
                                    </h3>

                                    <p className="text-purple-400 font-semibold mb-3 text-sm text-center">
                                        {leader.role}
                                    </p>

                                    {leader.linkedIn_url && (
                                        <a
                                            className="text-gray-100 text-lg leading-relaxed text-center flex justify-center mb-2"
                                            href={leader.linkedIn_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            LinkedIn
                                        </a>
                                    )}
                                </div>
                            </div>

                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}
