// components/home/VisionSection.tsx
'use client'

import { motion } from 'framer-motion'

export default function VisionSection() {

    return (
        <section id="Vision Section" className="relative py-20 overflow-hidden VisionSection">

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className=" flex justify-center items-start">

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.05 }}
                        className="relative"
                    >
                        <div className="p-20 rounded-2xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group shadow-lg flex flex-col justify-between min-h-[320px] md:min-h-[340px]">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 mb-6">
                                Propulsion for Earth Orbit and Beyond
                            </h2>
                        
                            <p className="text-md  text-gray-300 leading-[md]">
                                Cosmicport develops reusable methane-oxygen engines and propulsion systems that make sustained access to
                                space practical and scalable. Rooted in Thoothukudi, near India’s emerging spaceport, we support launch vehicles,
                                orbital transfer missions, and future in-space mobility.
                                Our focus is on flight-ready cryogenic systems that scale — turning advanced propulsion into deployable space
                                infrastructure.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
