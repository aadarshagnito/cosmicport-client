// 'use client'
// import React, { useEffect, useRef, useState } from 'react'
// import { ArrowRight, Play } from 'lucide-react'
// import { motion } from 'framer-motion'
// import * as THREE from 'three'

// export function Hero() {
//   const [isPlaying, setIsPlaying] = useState(false)
//   const canvasRef = useRef<HTMLCanvasElement | null>(null)
//   useEffect(() => {
//     if (!canvasRef.current) return
//     const canvas = canvasRef.current
//     const scene = new THREE.Scene()
//     const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
//     const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
//     renderer.setSize(window.innerWidth, window.innerHeight)
//     renderer.setPixelRatio(window.devicePixelRatio)
//     const globeGeometry = new THREE.SphereGeometry(2, 32, 32)
//     const globeMaterial = new THREE.MeshBasicMaterial({ color: 0x4a90e2, wireframe: true, transparent: true, opacity: 0.3 })
//     const globe = new THREE.Mesh(globeGeometry, globeMaterial)
//     scene.add(globe)
//     const starsGeometry = new THREE.BufferGeometry()
//     const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.8 })
//     const starsVertices: number[] = []
//     for (let i = 0; i < 1000; i++) {
//       const x = (Math.random() - 0.5) * 50
//       const y = (Math.random() - 0.5) * 50
//       const z = (Math.random() - 0.5) * 50
//       starsVertices.push(x, y, z)
//     }
//     starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3))
//     const stars = new THREE.Points(starsGeometry, starsMaterial)
//     scene.add(stars)
//     const rocketGeometry = new THREE.ConeGeometry(0.2, 0.8, 8)
//     const rocketMaterial = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.9 })
//     const rocket = new THREE.Mesh(rocketGeometry, rocketMaterial)
//     rocket.rotation.x = Math.PI
//     scene.add(rocket)
//     camera.position.z = 8
//     let mounted = true
//     let time = 0
//     const animate = () => {
//       if (!mounted) return
//       requestAnimationFrame(animate)
//       time += 0.01
//       globe.rotation.y += 0.002
//       globe.rotation.x = Math.sin(time * 0.3) * 0.1
//       stars.rotation.y += 0.0005
//       const orbitRadius = 3.5
//       rocket.position.x = Math.cos(time * 0.5) * orbitRadius
//       rocket.position.y = Math.sin(time * 0.5) * orbitRadius
//       rocket.position.z = Math.sin(time * 0.5) * 2
//       const angle = time * 0.5
//       rocket.rotation.z = -angle - Math.PI / 2
//       renderer.render(scene, camera)
//     }
//     animate()
//     const handleResize = () => {
//       camera.aspect = window.innerWidth / window.innerHeight
//       camera.updateProjectionMatrix()
//       renderer.setSize(window.innerWidth, window.innerHeight)
//     }
//     window.addEventListener('resize', handleResize)
//     return () => {
//       mounted = false
//       window.removeEventListener('resize', handleResize)
//       renderer.dispose()
//       globeGeometry.dispose()
//       globeMaterial.dispose()
//       starsGeometry.dispose()
//       starsMaterial.dispose()
//       rocketGeometry.dispose()
//       rocketMaterial.dispose()
//     }
//   }, [])
//   return (
//     <>
//       <motion.div
//         initial={{ opacity: 0, y: 12 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
     
//       >
//         <div className='relative'>
//         {!isPlaying && (
//           <>
//             {<img
//               src="https://cosmicport.com/wp-content/uploads/2025/10/Screenshot_2.png"
//               alt="Engine Test"
//               className="w-full h-full object-cover opacity-90"
//             />}

//             <button
//               onClick={() => setIsPlaying(true)}
//               className="absolute flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-md 
//                              border border-white/40 hover:bg-white/30 transition shadow-xl"
//             >
//               <Play className="text-white w-10 h-10" />
//             </button>
//           </>
//         )}

//           {isPlaying && (
//           <video
//             src="/videos/MicrosoftTeams-video.MP4"
//             controls
//             autoPlay
//             playsInline
//             className="w-full h-full object-cover"
//           />
//         )}
//         <div className=''>
//         <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center absolute">
         
//           <motion.div
//   initial={{ opacity: 0, y: 30 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.8 }}
// >
//   <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none">
//     <span className="text-white">UNVEILING </span>
//     <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
//       COSMIC ORIGINS
//     </span>
//   </h1> 
// </motion.div>

//           <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-xl md:text-2xl text-gray-100 mb-12 max-w-3xl mx-auto leading-relaxed">
//             Building the next generation of space infrastructure with
//             revolutionary technology and sustainable innovation
//           </motion.p>
//           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
//             <a href="#about" className="group px-8 py-4 bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2">
//               Explore Our Mission
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </a>
//             <a href="#contact" className="px-8 py-4 bg-white/25 backdrop-blur-sm text-white rounded-full font-semibold border border-white/40 hover:bg-white/25 transition-all duration-300">
//               Get in Touch
//             </a>
//           </motion.div>
//         </div></div>
// </div>
      
//       </motion.div>
//       <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden ]">
      
       
//       </section></>
//   )
// }
'use client'
import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import * as THREE from 'three'

export function Hero() {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <>
      {/* MAIN HERO WRAPPER - spacing restored */}
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 py-20 overflow-hidden Hero">

        {/* VIDEO BACKGROUND */}
        {isPlaying && (
          <video
            src="/videos/HomepageVideo.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-90 z-0"
          />
        )}

        {/* IMAGE PLACEHOLDER (only if not playing) */}
        {!isPlaying && (
          <>
            <img
              src="https://cosmicport.com/wp-content/uploads/2025/10/Screenshot_2.png"
              alt="Engine Test"
              className="absolute inset-0 w-full h-full object-cover opacity-90 z-0"
            />

            {/* PLAY BUTTON */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute z-20 flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-md 
              border border-white/40 hover:bg-white/30 transition shadow-xl"
            >
              <Play className="text-white w-10 h-10" />
            </button>
          </>
        )}

        {/* CONTENT OVERLAY */}
        <div className="relative z-10 max-w-7xl mx-auto text-center">

          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none">
              <span className="text-white">UNVEILING </span>
              <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
                COSMIC ORIGINS
              </span>
            </h1>
          </motion.div> */}

          {/* <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-100 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Building the next generation of space infrastructure with
            revolutionary technology and sustainable innovation
          </motion.p> */}

          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#about"
              className="group px-8 py-4 bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 text-white rounded-full font-semibold 
              hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2"
            >
              Explore Our Mission
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-8 py-4 bg-white/25 backdrop-blur-sm text-white rounded-full font-semibold 
              border border-white/40 hover:bg-white/25 transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div> */}

        </div>

      </section>
    </>
  )
}
