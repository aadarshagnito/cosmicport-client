'use client'
import { CircleCheckBig, Users, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'


export function AdvantageSection() {
  const advantages = [
    { icon: CircleCheckBig, title: 'Strategic Location', description: "Our Thoothukudi startup hub strategically enhances operational efficiency by being situated in close proximity to the Kulasekharapatnam launchport, a mere 50 kilometers away. This strategic location provides us with a distinct competitive advantage in our endeavors." },
    { icon: Users, title: 'Eco-Conscious Visionaries', description: "Sustainability is our core. As a visionary startup, we're redefining space technology with eco-friendly solutions for a cleaner cosmos." },
    { icon: ShieldCheck, title: 'End-to-End Solutions', description: "We're more than a startup. We provide complete packages, from Engine development to launch services, ensuring a seamless customer experience." },
  ]

  return (
    <section className="relative py-20 AdvantageSection">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">
            Cosmicport's Distinctive
            <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">Advantage</span>
          </h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">Three pillars that set us apart in the new space race</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <motion.div key={advantage.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.2 }} className="group relative">
              <div className="relative h-full p-8 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                <div className="relative">
                  <div className="w-16 h-16 mb-6 bg-gradient-to-br from-blue-700 via-purple-600 to-pink-700 rounded-xl flex items-center justify-center">
                    <advantage.icon className="w-8 h-8 text-white" />
                  </div>


                  <h3 className="text-2xl font-bold text-white mb-4">{advantage.title}</h3>
                  <p className="text-gray-100 leading-relaxed">{advantage.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
