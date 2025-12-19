'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import BlogDetailModal from './BlogDetailModal'

type BlogPost = {
  title: string
  image: string
  description: string
}

export function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  const blogPosts: BlogPost[] = [

    {
      title: 'Forbes India Top 100',
      image: '/ForbesIndia.png',
      description: "Cosmicport has been selected among Forbes India’s Top 100 Startups under Season 3 of the Leap to Unicorn initiative — IDFC FIRST Bank’s flagship program created in partnership with Moneycontrol and CNBC-TV18 to support startups shaping India’s future.\n\nSeason 3 of Leap to Unicorn saw over 6,300 applications from across India, from which a curated group of 600+ startups were shortlisted for a high-impact bootcamp focused on strategic clarity, business model refinement, and investor readiness. From this cohort, 100 startups were recognized for their innovation, execution capability, and long-term scale potential.\n\nThis recognition comes shortly after Cosmicport’s selection as a Top 24 global finalist at the Entrepreneurship World Cup, marking back-to-back validation of its work in building reusable methalox cryogenic propulsion systems from India for global space applications."
    },

    { title: 'Enterpreneurship World Cup 2025', image: '/EWC (1).jpg', description: "Cosmicport was selected among the Top 24 global finalists at the EntrepreneurshipWorld Cup 2025 in Riyadh, with Founder & CEO Liwaans Amuthan pitching thecompany’s vision for reusable methalox propulsion on a global stage. The teamshowcased how engines built in South India can make access to orbit cleaner,more affordable, and truly sustainable. The EWC platform also opened doors tonew relationships across Saudi Arabia’s fast‑growing startup ecosystem,reinforcing Cosmicport’s global ambition while staying rooted in Thoothukudi." },

    {
      title: 'Successful Torch Ignition', image: '/torch-integration.jpg', description: `Cosmicport has successfully validated its cryogenic torch ignitor, a key subsystem for reliable ignition in
methane–oxygen rocket engines. Fired on Diwali 2024, this milestone marks an important step toward
upcoming methalox engine hot-fire tests. The ignitor enables stable, repeatable engine starts under
extreme conditions, advancing Cosmicport’s progress toward demonstrating India’s first methalox
propulsion system from its test site in Thoothukudi.` },


    {
      title: ' Partnership with Vaanam Space', image: '/IMG_5028-min-1536x1025.jpg',
      description: "Cosmicport has partnered with Vaanam Space to enhance commercial outreach and strengthen its presence in the global space-tech ecosystem.Through this collaboration, Vaanam Space supports Cosmicport in building strategic industry connections, exploring global markets, and creating pathways for future partnerships. The effort complements Cosmicport’s technical milestones — including India’s first cryogenic Methalox engine test — with a strong platform for long-term growth.This partnership reflects Cosmicport’s commitment to combining engineering excellence with collaborative networks to shape the future of launch and orbital logistics from India."
    },

    { title: 'First Milestone with Successful Hot Fire Test', image: '/Picture1-2-1536x856.png', description: "Cosmicport has kicked off the New Year and Pongal celebrations with a major breakthrough—a successful hot fire test of our sub-scaled Methalox propulsion system, marking a critical step toward India’s first green and reusable small satellite launch vehicle.Conducted at our R&D facility, this test validates key combustion parameters, engine stability, and performance metrics, bringing us closer to full-scale engine development and future flight testing. With each milestone, we move closer to scalable, cost-effective, and sustainable space transportation. Stay tuned as we continue to push the boundaries of next-generation rocketry!" },

    { title: 'Cosmicport Shines at AWS Spacetech Accelerator Graduation Day', image: '/aws-1-1536x1025.jpg', description: "Cosmicport has partnered with Vaanam Space to enhance commercial outreach and strengthen its presence in the global space-tech ecosystem.Through this collaboration, Vaanam Space supports Cosmicport in building strategic industry connections, exploring global markets, and creating pathways for future partnerships. The effort complements Cosmicport’s technical milestones — including India’s first cryogenic Methalox engine test — with a strong platform for long-term growth.This partnership reflects Cosmicport’s commitment to combining engineering excellence with collaborative networks to shape the future of launch and orbital logistics from India." },

    { title: 'Cosmicport Signs MoU with Spacelabs', image: '/Spacelabs-1536x1152.jpg', description: "Cosmicport has signed an MoU with Spacelabs, strengthening collaboration in trajectory planning, mission design, and GNC systems. The agreement was formalized in the presence of Liwaans Amuthan, Naveen TS Velayudham, Mrs. Sheela D S, and Mr. Debadatta Mishra, who initiated the partnership, This collaboration merges Spacelabs technical expertise with Cosmicports innovative approach, paving the way for advancements in precision launches and space mission development." },


    { title: ' Space Club Launch at Vikasa School', image: '/Vikasa-1536x864.jpeg', description: "Cosmicport has inaugurated the Vikasa Space Club in Thoothukudi, fostering young space enthusiasts with hands-on learning in rocketry, satellites, and innovation. The launch event featured Mr. Prabhakar CA, former ISRO scientist, who inspired students with insights into satellite technology. Students were shortlisted through an exam and grouped into teams focusing on Cubesats, Nanosats, Rocketry, and Rovers. Cosmicport will provide technical guidance, event exposure, and mentorship, ensuring long-term engagement. The initiative reflects Cosmicport's commitment to education and nurturing future space talent." },

    { title: 'India Space Congress 2024', image: '/India-Space-Congress-min-1536x1024.jpg', description: "Cosmicport participated in the India Space Congress 2024, where Founder & CEO Liwaans Amuthan spoke on a panel alongside leaders from Agnikul and EtherealX, emphasizing Thoothukudi’s role as a future space hub and its proximity to Kulasekharapatnam Spaceport.Liwaans highlighted Cosmicport’s vision for sustainable space access, focusing on Methalox propulsion, reusable launch vehicles, and SAR satellite solutions for applications like maritime monitoring and infrastructure planning.The event reinforced Cosmicport’s commitment to horizontal integration, industry collaboration, and shaping India’s green space ecosystem." },


    { title: ' Exploring  New Horizons in  Netherlands', image: '/Netherlands-1536x1152.jpg', description: "Cosmicport has inaugurated the Vikasa Space Club in Thoothukudi, fostering young space enthusiasts with hands-on learning in rocketry, satellites, and innovation. The launch event featured Mr. Prabhakar CA, former ISRO scientist, who inspired students with insights into satellite technology.Students were shortlisted through an exam and grouped into teams focusing on Cubesats, Nanosats, Rocketry, and Rovers. Cosmicport will provide technical guidance, event exposure, and mentorship, ensuring long-term engagement. The initiative reflects Cosmicport’s commitment to education and nurturing future space talent." },

    { title: ' Global Investors Meet 2024', image: '/IMG-20231130-WA0018.jpg', description: "Cosmicport formalized its commitment to Tamil Nadu’s space and defense sector at the Global Investors Meet (GIM) 2024 in Chennai, with an MoU signed with the Tamil Nadu government for a ₹200 Cr investment.During the District Investment Conclave on November 30, 2023, MP Kanimozhi Karunanidhi presented the executed MoU to Cosmicport’s representatives. As part of this commitment, Cosmicport is constructing its headquarters in Thoothukudi, with an initial 15,000 sq. ft. R&D facility on 1.4 acres, set to expand between 2025-2026." },
  ]

  return (
    <section className="relative py-10 BlogSection">
      <div className="max-w-8xl mx-auto px-6 lg:px-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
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

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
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

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                  {post.title}
                </h3>

                <div className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all duration-300">
                  Read More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </section>
  )
}
