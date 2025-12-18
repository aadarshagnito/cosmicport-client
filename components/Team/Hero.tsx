'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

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
            image: '/images/image 9.jpg',
            linkedIn_url: "https://www.linkedin.com/in/naveen-ts-velayudham/​"
        },
        {
            name: ' Mr Prabhakar CA',
            role: 'Satellite Visonary',
            image: '/images/image 3.jpg',
            linkedIn_url: ""
        },
        {
            name: ' Mr Alaguvelu K',
            role: 'lalation System Specialist',
            image: '/images/image 4.jpg',
            linkedIn_url: ""
        },
        {
            name: ' Mr Thomas Tharian K',
            role: 'Materials & Metallugry Expert',
            image: '/images/image 5.jpg',
            linkedIn_url: ""
        },
        {
            name: ' Mr Ambalavanan S',
            role: 'Cryogenic Propulsion  Specialist',
            image: '/images/image 6.jpg',
            linkedIn_url: ""
        },
        {
            name: ' Mr Nambi Narayanan',
            role: 'Strategic Advisor',
            image: '/images/image 7.jpg',
            linkedIn_url: ""
        },
        {
            name: 'Dr Muthukumar R​',
            role: 'Structural Analysis Specialist​',
            image: '/images/image 1.jpg',
            linkedIn_url: ""
        },
        {
            name: 'Mr Narayanan G​',
            role: 'Integration Strategiest​',
            image: '/images/image 2.jpg',
            linkedIn_url: ""
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(4);

    useEffect(() => {
        function updateVisibleCount() {
            if (typeof window === 'undefined') return;
            const w = window.innerWidth;
            if (w < 768) setVisibleCount(1);
            else if (w < 1024) setVisibleCount(2);
            else setVisibleCount(4);
        }
        updateVisibleCount();
        window.addEventListener('resize', updateVisibleCount);
        return () => window.removeEventListener('resize', updateVisibleCount);
    }, []);

    const total = advisors.length;
    const visibleAdvisors = Array.from({ length: visibleCount }).map((_, i) => {
        const idx = (currentIndex + i) % total;
        return advisors[idx];
    });

    const rowVariants = {
        enter: (dir: 1 | -1) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
        center: { x: 0, opacity: 1 },
    };

    return (
        <section className="relative py-13">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Top image with overlay text */}
                <div className="relative w-full h-72">
                    <motion.img
                        src="/images/image11.png" // Path to your top image
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-60" // Light opacity for background image
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ duration: 1 }}
                    />
                    <div className="absolute inset-0 flex justify-center items-center text-center text-white z-10">
                        <div className="bg-black bg-opacity-50 p-4 rounded-lg">
                            <h2 className="text-3xl font-bold">Our Stellar Team</h2>
                            <p className="mt-2">Meet the minds behind the mission.</p>
                        </div>
                    </div>
                </div>

                <div className="relative mt-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {visibleAdvisors.map((advisor, index) => (
                            <motion.div
                                key={index}
                                className="bg-white p-4 rounded-lg shadow-md text-center"
                                variants={rowVariants}
                                initial="enter"
                                animate="center"
                                exit="enter"
                                custom={index % 2 === 0 ? 1 : -1}
                                transition={{ type: 'tween', duration: 0.5 }}
                            >
                                <img src={advisor.image} alt={advisor.name} className="w-24 h-24 rounded-full mx-auto" />
                                <h3 className="mt-4 text-xl font-semibold">{advisor.name}</h3>
                                <p className="text-sm text-gray-600">{advisor.role}</p>
                                {advisor.linkedIn_url && (
                                    <a href={advisor.linkedIn_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 mt-2 inline-block">
                                        LinkedIn Profile
                                    </a>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
