// components/contact/ContactCards.tsx
'use client'

import React from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export function ContactInfo() {
    const items = [
        {
            id: 'email',
            Icon: Mail,
            title: 'Email Us',
            content: 'contact@cosmicport.com',
            href: 'mailto:contact@cosmicport.com',
            small: 'We typically reply within 1–2 business days.',
        },
        {
            id: 'address',
            Icon: MapPin,
            title: 'Address',
            content: '2/3C/2, Ganesh Nagar Main Road, Thoothukudi 628008, TN, India',
            href: 'https://www.google.com/maps?q=2/3C/2%2C+Ganesh+Nagar+Main+Road%2C+Thoothukudi+628008%2C+TN%2C+India',
            small: 'Visit our Thoothukudi HQ',
        },
        {
            id: 'phone',
            Icon: Phone,
            title: 'Call Us',
            content: '+91 461-4053348',
            href: 'tel:+914614053348',
            small: 'Available during business hours',
        },
    ]

    return (
        <section className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center pb-6">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">Contact</span>
                </h1>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                {items.map((it) => {
                    const Icon = it.Icon
                    return (
                        <motion.article
                            key={it.id}
                            whileHover={{ translateY: -6 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                            className="relative group rounded-2xl overflow-hidden"
                            aria-label={it.title}
                        >
                            {/* subtle gradient overlay using Tailwind */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />

                            {/* card body with glass effect */}
                            <div className="relative h-full p-6 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-2xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group flex flex-col items-center text-center gap-4">

                                {/* gradient icon badge */}
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 shadow-lg">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">{it.title}</h3>
                                    <a
                                        href={it.href}
                                        target={it.href.startsWith('http') ? '_blank' : undefined}
                                        rel={it.href.startsWith('http') ? 'noreferrer' : undefined}
                                        className="text-sm text-gray-200 hover:text-purple-300 transition-colors break-words"
                                    >
                                        {it.content}
                                    </a>

                                    {it.small && <p className="text-xs text-gray-400 mt-3">{it.small}</p>}
                                </div>

                                {/* subtle hover glow (using pseudo layering) */}
                                <span
                                    className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    style={{
                                        boxShadow: '0 20px 60px rgba(124,58,237,0.07)',
                                    }}
                                />
                            </div>
                        </motion.article>
                    )
                })}
            </motion.div>
        </section>
    )
}

export default ContactInfo
