'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

type Props = {
    primaryImage?: string
    hoverImage?: string
    title?: string
    subtitle?: string
    features?: string[]
    minHeight?: string
}

export default function CryonixSection({
    primaryImage = '/cryonix.png',
    title = 'Cryonix: The Engine Built for Reusability',
    minHeight = 'min-h-[280px]',
}: Props) {
    return (
        <section className="relative pt-2 pb-10 overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 12%, rgba(0,0,0,0.3) 72%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 12%, rgba(0,0,0,0.3) 72%, rgba(0,0,0,0) 100%)',
                }}
            />
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`relative rounded-2xl overflow-hidden shadow-xl flex items-center justify-center ${minHeight}`}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                            }
                        }}
                        aria-label="Toggle vehicle detail view"
                    >
                        <div className="relative w-full h-full flex items-center justify-center p-6">
                            <div className="absolute inset-0 bg-gradient-to-t from-black to-black/30 pointer-events-none" />
                            <div className="relative z-10 flex items-center justify-center w-full h-full">
                                <img
                                    src={primaryImage}
                                    alt={`${title} primary`}
                                    loading="lazy"
                                    className={`max-h-[340] max-w-full object-contain transition-opacity duration-400 ease-out $`}
                                />

                            </div>
                        </div>
                    </motion.div>


                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.05 }}
                        className={`relative rounded-2xl flex flex-col justify-between`}
                    >
                        <div className={`p-6 rounded-2xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group shadow-lg flex flex-col  ${minHeight}`}>
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 
group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 
rounded-2xl transition-all duration-300 pointer-events-none" />
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700">
                                {title}
                            </h2>
                            <p className="space-y-3 text-sm mt-4  text-gray-300">
                                Modern space operations demand propulsion systems that can fly repeatedly, reliably, and sustainably. Cryonix is
                                our answer—a methalox engine designed from the ground up for rapid turnaround and multi-mission operations.
                                From powering Mach Blue's nine-engine cluster to enabling orbital transfer vehicles and deep-space missions,
                                Cryonix delivers the performance and reusability the space economy requires. Clean-burning methane-oxygen
                                propulsion, restart capability, and deep throttling make Cryonix the foundation for tomorrow's space infrastructure.
                            </p>

                            <Link href="/cryonix" className="flex items-center gap-4 mt-10 text-purple-400 font-semibold group-hover:gap-6 transition-all duration-300">
                                Read More
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4" aria-hidden="true">
                                    <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
                                </svg>
                            </Link>
                        </div>
                        <div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
