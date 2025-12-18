
'use client'

import React from 'react'
import { motion } from 'framer-motion'

export function Advisors() {
  const advisors = [
    {
      name: 'Mr Alaguvelu K',
      role: 'Propulsion Systems Specialist',
      image: '/images/image4.png',
      linkedIn_url: '',
    },
    {
      name: 'Mr Nambi Narayanan',
      role: 'Strategic Advisor',
      image: '/images/image7.png',
      linkedIn_url: '',
    },
    {
      name: 'Mr Ambalavanan S',
      role: 'Cryogenic Propulsion Specialist',
      image: '/images/image6.png',
      linkedIn_url: '',
    },
    {
      name: 'Dr Muthukumar R',
      role: 'Structural Analysis Specialist',
      image: '/images/image1.jpg',
      linkedIn_url: '',
    },
    {
      name: 'Mr Thomas Tharian K',
      role: 'Materials & Metallurgy Expert',
      image: '/images/image5.png',
      linkedIn_url: '',
    },
    {
      name: 'Mr Prabhakar CA',
      role: 'Satellite Visionary',
      image: '/images/image3.png',
      linkedIn_url: '',
    },
    {
      name: 'Mr Narayanan G',
      role: 'Integration Strategist',
      image: '/images/image2.png',
      linkedIn_url: '',
    },
  ]

  return (
    <section className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Our Advisors
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mt-6">
            Industry pioneers guiding our mission with experience and vision.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {advisors.map((advisor, index) => (
            <motion.div
              key={advisor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-gray-900 to-gray-950 hover:border-purple-500/40 transition-all duration-300"
            >
              {/* Standard Portrait Frame */}
              <div className="relative h-[320px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center">
                <img
                  src={advisor.image}
                  alt={advisor.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Soft overlay for consistency */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Info */}
              <div className="px-6 py-6 text-center">
                <h3 className="text-xl font-semibold text-white">
                  {advisor.name}
                </h3>

                <p className="mt-2 text-sm text-purple-400 font-medium">
                  {advisor.role}
                </p>

                {advisor.linkedIn_url && (
                  <a
                    href={advisor.linkedIn_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-sm text-gray-300 hover:text-purple-400 transition"
                  >
                    LinkedIn →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
