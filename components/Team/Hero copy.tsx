'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'


export function Team() {

    const advisors = [
        {
            name: 'Liwaans Amuthan',
            role: 'Founder & CEO',
            image: '/images/image 8.jpg',
            linkedIn_url: "https://www.linkedin.com/in/liwaans/​​"
        },
        {
            name: 'Naveen Velayudham',
            role: 'Co-Founder & Ops',
            image: '/images/image 9.jpg', linkedIn_url: "https://www.linkedin.com/in/naveen-ts-velayudham/​"

        },
        {
            name: ' Mr Prabhakar CA',
            role: 'Satellite Visonary',
            image: '/images/image 3.jpg', linkedIn_url: ""

        },
        {
            name: ' Mr Alaguvelu K',
            role: 'Population System Specialist',
            image: '/images/image 4.jpg', linkedIn_url: ""
        },
        {
            name: ' Mr Thomas Tharian K',
            role: 'Materials & Metallugry Expert',
            image: '/images/image 5.jpg', linkedIn_url: ""
        },
        {
            name: ' Mr Ambalavanan S',
            role: 'Cryogenic Propulsion  Specialist',
            image: '/images/image 6.jpg', linkedIn_url: ""
        },
        {
            name: ' Mr Nambi Narayanan',
            role: 'Strategic Advisor',
            image: '/images/image 7.jpg', linkedIn_url: ""
        },
        {
            name: 'Dr Muthukumar R​',
            role: 'Structural Analysis Specialist​',
            image: '/images/image 1.jpg', linkedIn_url: ""
        },
        {
            name: 'Mr Narayanan G​',
            role: 'Integration Strategiest​',
            image: '/images/image 2.jpg', linkedIn_url: ""
        },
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


    const total = advisors.length
    const visibleAdvisors = Array.from({ length: visibleCount }).map((_, i) => {
        const idx = (currentIndex + i) % total
        return advisors[idx]
    })


    const rowVariants = {
        enter: (dir: 1 | -1) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
        center: { x: 0, opacity: 1 },
    }


    return (
        <section className="relative py-13">
            <div className="max-w-full mx-auto">

                <div className="relative w-full h-[60vh] overflow-hidden">

                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{
                            backgroundImage: 'url("/images/image11.png")',
                        }}
                    />

                    {/* Animated Heading */}
                    <div className="relative z-20 flex items-center justify-center h-full text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-none max-w-7xl">
                                {/* <span className="text-white">UNVEILING </span> */}
                                <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
                                    We’re pushing the boundaries of how fast space moves.
                                </span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-xl md:text-2xl text-gray-100 my-12 max-w-3xl mx-auto leading-relaxed"
                            >
                                From test infrastructure to engine trials, from prototypes to launch, our team is progressing at a rate unmatched in the rocket industry.
                            </motion.p>
                        </motion.div>
                    </div>

                </div>

            </div>
        </section>
    )
}