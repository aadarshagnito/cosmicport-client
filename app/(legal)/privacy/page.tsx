'use client'

import { motion } from 'framer-motion'

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-black relative overflow-hidden">
            <div className="fixed inset-0 z-0">
                {[...Array(150)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse-small"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                            opacity: Math.random() * 0.7 + 0.3,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${Math.random() * 3 + 2}s`,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 pt-32 pb-24">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="p-20 rounded-2xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group shadow-lg flex flex-col justify-between min-h-[320px] md:min-h-[340px]">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />
                            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">
                                Privacy Policy
                            </h1>

                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Cosmicport values privacy and transparency. This page provides a
                                general overview of how information is handled on our platform.
                            </p>

                            <div className="space-y-6 text-gray-300 leading-relaxed">
                                <p>
                                    We may collect basic information such as name, email address,
                                    or contact details when users voluntarily submit forms or
                                    reach out to us.
                                </p>

                                <p>
                                    Any information shared is used solely for communication,
                                    responding to inquiries, and improving our services and user
                                    experience.
                                </p>

                                <p>
                                    Cosmicport does not sell or misuse personal data. As our
                                    infrastructure evolves, detailed data protection practices
                                    will be published on this page.
                                </p>

                                <p>
                                    By using this website, you acknowledge and accept this general
                                    approach to privacy.
                                </p>

                                <p className="pt-4 text-sm text-gray-400">
                                    For questions regarding privacy, contact us at{' '}
                                    <span className="text-white font-medium">
                                        contact@cosmicport.com
                                    </span>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
