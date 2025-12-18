// components/home/WhoWeAre.tsx
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function WhoWeAre() {
    const [isPlaying, setIsPlaying] = useState(false)

    return (
        <section id="who-we-are" className="relative py-20 overflow-hidden WhoWeAre">

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-extrabold text-gray-100 tracking-tight">
                        WHO WE ARE
                    </h2>
                </div> */}

                {/* <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">
                        ONE MISSION AT A TIME
                    </h2>
                </motion.div> */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-black/60 min-h-[320px] md:min-h-[340px] relative flex items-center justify-center"
                    >
                        {!isPlaying && (
                            <>
                                <img
                                    src="https://cosmicport.com/wp-content/uploads/2025/10/Screenshot_2.png"
                                    alt="Engine Test"
                                    className="w-full h-full object-cover opacity-90"
                                />

                                <button
                                    onClick={() => setIsPlaying(true)}
                                    className="absolute flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-md 
                             border border-white/40 hover:bg-white/30 transition shadow-xl"
                                >
                                    <Play className="text-white w-10 h-10" />
                                </button>
                            </>
                        )}

                        {isPlaying && (
                            <video
                                src="https://cosmicport.com/wp-content/uploads/2025/02/6CH4-12O2-100N-1440p.mp4"
                                controls
                                autoPlay
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.05 }}
                        className="relative"
                    >
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group shadow-lg flex flex-col justify-between min-h-[320px] md:min-h-[340px]">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                            {/* <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className='mb-6'> */}
                            {/* <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">Who we are</h3> */}
                            {/* <h3 className="text-2xl md:text-3xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
                                    WHO WE ARE
                                </h3> */}
                            {/* <p className="text-xl text-gray-100 max-w-2xl mx-auto">ONE MISSION AT A TIME</p> */}
                            {/* </motion.div> */}
                            {/* <p className="text-sm font-semibold text-purple-400">ONE MISSION AT A TIME</p> */}
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 mb-6">
                                WHO WE ARE
                            </h2>
                            {/* <h3 className="text-4xl font-extrabold text-gray-100 mb-2">{title}</h3> */}

                            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
                                Every great journey begins with a single step. Each mission we launch is a step toward a future where space is accessible, sustainable, and reusable.
                            </p>
                            <p className="text-sm text-gray-300 leading-[sm]">
                                {/* We are building India’s first green launch system, powered by liquid Methane, cutting costs and eliminating ocean waste. From Kulasekharapatnam, we enable high-frequency, low-emission launches, shaping the path for deeper exploration, planetary missions, and the next era of discovery. */}
                                {/* {Earth, Orbit, and Beyond */}
{/* 
                                Cosmicport develops reusable methane–oxygen rocket engines and propulsion architecture that make access to space more efficient, scalable, and sustainable. Rooted in Thoothukudi near India’s next spaceport, we focus on cryogenic propulsion as the core infrastructure for launch vehicles, orbital transfer vehicles, and future deep‑space missions.
 
What began as an obsession with Black Holes and Cosmic Origins now drives a practical mission: to define the thrust frameworks that carry humanity from its shoreline to the deepest parts of the cosmos. */}

                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
