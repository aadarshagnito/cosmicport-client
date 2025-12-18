'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import Link from 'next/link'
import BlogDetailModal, { BlogDetail } from '../blog/BlogDetailModal'

type BlogPost = {
  id: number
  title: string
  image: string
  description: string
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Enterpreneurship World cup 2025',
    image: '/EWC (1).jpg',
    description: "Cosmicport was selected among the Top 24 global finalists at the EntrepreneurshipWorld Cup 2025 in Riyadh, with Founder & CEO Liwaans Amuthan pitching thecompany’s vision for reusable methalox propulsion on a global stage. The teamshowcased how engines built in South India can make access to orbit cleaner,more affordable, and truly sustainable. The EWC platform also opened doors tonew relationships across Saudi Arabia’s fast‑growing startup ecosystem,reinforcing Cosmicport’s global ambition while staying rooted in Thoothukudi."
  },

  {
    id: 2,
    title: 'Successful Torch Integration',
    image: '/torch-integration.jpg',
    description: `Cosmicport has successfully validated its cryogenic torch ignitor, a key subsystem for reliable ignition in
    methane–oxygen rocket engines. Completed during Diwali, this milestone marks an important step toward
    upcoming methalox engine hot-fire tests. The ignitor enables stable, repeatable engine starts under
    extreme conditions, advancing Cosmicport’s progress toward demonstrating India’s first methalox
    propulsion system from its test site in Thoothukudi.`
  },
  {
    id: 3,
    title: ' Partnership with Vaanam Space',
    image: '/IMG_5028-min-1536x1025.jpg',
    description: "Cosmicport has partnered with Vaanam Space to enhance commercial outreach and strengthen its presence in the global space-tech ecosystem.Through this collaboration, Vaanam Space supports Cosmicport in building strategic industry connections, exploring global markets, and creating pathways for future partnerships. The effort complements Cosmicport’s technical milestones — including India’s first cryogenic Methalox engine test — with a strong platform for long-term growth.This partnership reflects Cosmicport’s commitment to combining engineering excellence with collaborative networks to shape the future of launch and orbital logistics from India."
  },
]

export function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogDetail | null>(null)
  return (
    <section className="relative py-10 BlogSection">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-10">
            <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
              Latest
            </span>
            <span className="block bg-gradient-to-r h-[90px] from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
              Insights
            </span>
          </h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">
            Stay updated with our latest developments and industry perspectives
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="text-center mt-16">
          <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-4 bg-white/25 backdrop-blur-sm text-white rounded-full font-semibold border border-white/40 hover:bg-white/25 transition-all duration-300">View All Articles<ArrowRight className="w-5 h-5" /></Link>
        </motion.div>
      </div>

      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </section>
  )
}
