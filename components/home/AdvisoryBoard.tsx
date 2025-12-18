'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'


export function AdvisoryBoard() {
  // const advisors = [
  //   { name: 'Dr. Sarah Chen', title: 'Former NASA Chief Engineer', bio: '25+ years in aerospace engineering with expertise in propulsion systems and mission architecture.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
  //   { name: 'Marcus Rodriguez', title: 'SpaceX Veteran & Investor', bio: 'Led multiple successful launches and brings deep industry connections and strategic insight.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
  //   { name: 'Dr. Yuki Tanaka', title: 'Quantum Propulsion Researcher', bio: 'Pioneer in next-generation propulsion technology with 15 patents in advanced space systems.', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop' },
  //   { name: 'Admiral James Foster', title: 'U.S. Space Force (Ret.)', bio: 'Strategic advisor on defense applications and government partnerships in the space sector.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  //   { name: 'Prof. Amina El-Sayed', title: 'Astrophysicist & Systems Architect', bio: 'Expert in deep-space mission design and autonomous systems with contributions to multiple flagship observatories.', image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&h=400&fit=crop' },
  // ]

    const advisors = [
    {
      name: 'Liwaans Amuthan',
      role: 'Founder & CEO',
      image: '/images/image 8.jpg',
      linkedIn_url:`https://www.linkedin.com/in/liwaans​​`
    },
    {
      name: 'Naveen Velayudham',
      role: 'Co-Founder & Ops',
      image: '/images/image 9.jpg'   ,   linkedIn_url:"https://www.linkedin.com/in/naveen-ts-velayudham/​"

    },
    {
      name: ' Mr Prabhakar CA',
      role: 'Satellite Visonary',
      image: '/images/image 3.jpg'   ,   linkedIn_url:""

    },
    {
      name: ' Mr Alaguvelu K',
      role: 'Population System Specialist',
      image: '/images/image 4.jpg',   linkedIn_url:""
    },
    {
      name: ' Mr Thomas Tharian K',
      role: 'Materials & Metallugry Expert',
      image: '/images/image 5.jpg',   linkedIn_url:""
    },
    {
      name: ' Mr Ambalavanan S',
      role: 'Cryogenic Propulsion  Specialist',
      image: '/images/image 6.jpg',   linkedIn_url:""
    },
    {
      name: ' Mr Nambi Narayanan',
      role: 'Strategic Advisor',
      image: '/images/image 7.jpg',   linkedIn_url:""
    },
{
      name: 'Dr Muthukumar R​',
      role: 'Structural Analysis Specialist​',
      image: '/images/image 1.jpg',   linkedIn_url:""
    },
    {
      name: 'Mr Narayanan G​',
      role: 'Integration Strategiest​',
      image: '/images/image 2.jpg',   linkedIn_url:""
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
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


  const handleNext = () => { setDirection(1); setCurrentIndex((prev) => (prev + 1) % total) }
  const handlePrev = () => { setDirection(-1); setCurrentIndex((prev) => (prev - 1 + total) % total) }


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
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">Meet the
            <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">Advisory Board</span>
          </h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">World-class expertise guiding our mission to the stars</p>
        </motion.div>


        <div className="relative">
          <button type="button" onClick={handlePrev} className="hidden md:flex absolute -left-10 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/30 hover:bg-white/20 backdrop-blur-sm transition">
            <span className="text-white text-2xl leading-none">‹</span>
          </button>


          <div className="overflow-hidden ">
            <motion.div key={currentIndex} variants={rowVariants as any} initial="enter" animate="center" custom={direction} transition={{ duration: 0.45, ease: 'easeInOut' }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {visibleAdvisors.map((advisor) => (
                <div key={advisor.name} className="relative  bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl  border-2 border-white/40  hover:border-purple-500/50 transition-all duration-300 group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                  <div className="relative">
                    <img src={advisor.image} alt={advisor.name} className="w-full h-72  object-cover object-top rounded-tl-2xl rounded-tr-2xl -purple-500/50 mx-auto" />
                    <h3 className="text-xl font-bold text-white my-2 text-center">{advisor.name}</h3>
                    <p className="text-purple-400 font-semibold mb-3 text-sm text-center">{advisor.role}</p>
                    {advisor.linkedIn_url && 
                    <a className="text-gray-100 text-lg leading-relaxed text-center flex justify-center mb-2" href={advisor.linkedIn_url}>LinkedIn</a>
                    }
                    
                  </div>
                </div>
              ))}
            </motion.div>
          </div>


          <button type="button" onClick={handleNext} className="hidden md:flex absolute -right-10 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/30 hover:bg-white/20 backdrop-blur-sm transition">
            <span className="text-white text-2xl leading-none">›</span>
          </button>
        </div>
      </div>
    </section>
  )
}