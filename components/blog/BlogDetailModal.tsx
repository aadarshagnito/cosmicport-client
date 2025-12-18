'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'

export type BlogDetail = {
    title: string
    image: string
    description: string
}

type Props = {
    post: BlogDetail | null
    onClose: () => void
}

const HEADER_HEIGHT = 80

export default function BlogDetailModal({ post, onClose }: Props) {
    useEffect(() => {
        if (post) document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = ''
        }
    }, [post])

    return (
        <AnimatePresence>
            {post && (
                <motion.div
                    className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm overflow-y-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <div
                        className="flex justify-center px-4"
                        style={{ paddingTop: HEADER_HEIGHT + 24 }}
                    >
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 30, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                            className="
                relative w-full max-w-5xl
                rounded-3xl
                bg-gradient-to-br from-blue-700/10 via-purple-600/10 to-pink-700/10
                backdrop-blur-xl border border-white/20
                shadow-2xl overflow-hidden
              "
                        >
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-20 text-white/70 hover:text-white"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2">
                                <div className="flex items-center justify-center bg-black/30 p-4">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="max-h-[75vh] w-full object-contain rounded-xl"
                                    />
                                </div>
                                <div className="p-6 md:p-8 flex flex-col justify-center">
                                    <h3 className="text-3xl font-bold text-white mb-4">
                                        {post.title}
                                    </h3>

                                    <p className="text-gray-200 leading-relaxed whitespace-pre-line">
                                        {post.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
