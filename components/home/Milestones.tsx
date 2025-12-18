// 'use client'
// import React from 'react'
// import { motion } from 'framer-motion'
// import { CheckCircle2 } from 'lucide-react'


// export function Milestones() {
//   const milestones = [
//   { 
//     year: 'Jan 2025', 
//     title: 'Prototype Engine', 
//     description: 'Successfully completed our inaugural test flight, validating core propulsion and guidance systems.',
//     videoSrc: 'https://cosmicport.com/wp-content/uploads/2025/02/6CH4-12O2-100N-1440p.mp4' // Video for this milestone
//   },
//   { 
//     year: 'June 2025', 
//     title: 'Injector', 
//     description: 'Begin regular commercial launches with our flagship vehicle, serving government and private sector clients.',
//     videoSrc: '' // No video for this milestone
//   },
//   { 
//     year: 'Oct 2025', 
//     title: 'Ignitor', 
//     description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
//     videoSrc: '' // No video for this milestone
//   },
//   { 
//     year: 'Dec 2025', 
//     title: 'Cryogenic Engine', 
//     description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
//     videoSrc: '' // No video for this milestone
//   },
//   { 
//     year: 'Mar 2026', 
//     title: 'Turbopump', 
//     description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
//     videoSrc: '' // No video for this milestone
//   },
//   { 
//     year: 'June 2026', 
//     title: 'Integrated Methalox Engine', 
//     description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
//     videoSrc: 'https://cosmicport.com/wp-content/uploads/2025/02/6CH4-12O2-100N-1440p.mp4' // Video for this milestone
//   },
// ];



//   return (
//     <section className="relative py-10 Milestones">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">
//         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20">
//           <h2 className="text-5xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">Mission
//             <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">Milestones</span>
//           </h2>
//           <p className="text-xl text-gray-100 max-w-2xl mx-auto">Our roadmap to revolutionizing space access</p>
//         </motion.div>

//         <div className="relative">
//           <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-700 via-purple-600 to-pink-700" />


//           <div className="space-y-24">
//             {milestones.map((milestone, index) => (
//               <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.2 }} className={`relative grid md:grid-cols-2 gap-8 items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
//                 <div className={`${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:col-start-2 md:pl-16'}`}>
//                   <div className="inline-block px-4 py-2 bg-gradient-to-br from-blue-700 via-purple-600 to-pink-700 rounded-full text-white font-bold text-sm mb-4">{milestone.year}</div>
//                   <h3 className="text-3xl font-bold text-white mb-4">{milestone.title}</h3>
//                   {/* <p className="text-gray-100 leading-relaxed">{milestone.description}</p> */}

//                   <motion.div
//                     initial={{ opacity: 0, y: 12 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.7 }}
//                     className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-black/60 min-h-[320px] md:min-h-[340px] relative flex items-center justify-center"
//                   >
//                     {!isPlaying && (
//                       <>
//                         <img
//                           src="https://cosmicport.com/wp-content/uploads/2025/10/Screenshot_2.png"
//                           alt="Engine Test"
//                           className="w-full h-full object-cover opacity-90"
//                         />

//                         <button
//                           onClick={() => setIsPlaying(true)}
//                           className="absolute flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-md 
//                              border border-white/40 hover:bg-white/30 transition shadow-xl"
//                         >
//                           <Play className="text-white w-10 h-10" />
//                         </button>
//                       </>
//                     )}

//                     {isPlaying && (
//                       <video
//                         src="https://cosmicport.com/wp-content/uploads/2025/02/6CH4-12O2-100N-1440p.mp4"
//                         controls
//                         autoPlay
//                         playsInline
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                   </motion.div>
//                 </div>


//                 <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-blue-700 via-purple-600 to-pink-700 rounded-full items-center justify-center border-4 border-black">
//                   <CheckCircle2 className="w-8 h-8 text-white" />
//                 </div>


//                 <div className={`hidden md:block ${index % 2 === 0 ? 'md:col-start-2' : ''}`} />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'


export function Milestones() {
  const milestones = [
    {
      year: '2026',
      title: 'Cryogenic Engine',
      description: 'Successfully completed our inaugural test flight, validating core propulsion and guidance systems.',
      videoSrc: '' // Video for this milestone
    },
    {
      year: '2027',
      title: 'Sub-orbital',
      description: 'Begin regular commercial launches with our flagship vehicle, serving government and private sector clients.',
      videoSrc: '' // No video for this milestone
    },
    {
      year: '2028',
      title: 'Stage Qualification',
      description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
      videoSrc: '' // No video for this milestone
    },
    {
      year: ' 2029',
      title: 'Commercial Launches',
      description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
      videoSrc: '' // No video for this milestone
    },
    // {
    //   year: 'Mar 2026',
    //   title: 'Turbopump',
    //   description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
    //   videoSrc: '' // No video for this milestone
    // },
    // {
    //   year: 'June 2026',
    //   title: 'Integrated Methalox Engine',
    //   description: 'Establish permanent infrastructure supporting sustained lunar missions and deep space exploration.',
    //   videoSrc: '' // Video for this milestone
    // },
  ];

  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative py-10 Milestones">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">Mission
            <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">Milestones</span>
          </h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">Our roadmap to revolutionizing space access</p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-700 via-purple-600 to-pink-700" />

          <div className="space-y-24">
            {milestones.map((milestone, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.2 }} className={`relative grid md:grid-cols-2 gap-8 items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                <div className={`${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:col-start-2 md:pl-16'}`}>
                  <div className="inline-block px-4 py-2 bg-gradient-to-br from-blue-700 via-purple-600 to-pink-700 rounded-full text-white font-bold text-sm mb-4">{milestone.year}</div>
                  <h3 className="text-3xl font-bold text-white mb-4">{milestone.title}</h3>
                  {milestone.videoSrc && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-black/60 relative flex items-center justify-center aspect-w-16 aspect-h-9"
                    >
                      {/* Video tag will now fill the parent container's size */}
                      <video
                        src={milestone.videoSrc}
                        controls
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )}
                </div>

                {/* Circle Icon */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-blue-700 via-purple-600 to-pink-700 rounded-full items-center justify-center border-4 border-black">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>

                <div className={`hidden md:block ${index % 2 === 0 ? 'md:col-start-2' : ''}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
