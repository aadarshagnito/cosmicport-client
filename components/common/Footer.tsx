'use client'
import React from 'react'
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const footerLinks = {
    Company: [
      { name: 'Home', href: '/' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact Us', href: '/contactus' },
      { name: 'Blog', href: '/blog' }
    ],
    Legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' }
    ],
  }


  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/cosmicport/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/cosmicport/', label: 'Instagram' },
    { icon: XLogo, href: 'https://x.com/CosmicportSpace', label: 'X' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/cosmicport/', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://www.youtube.com/@CosmicportSpace', label: 'Youtube' },
  ]


  return (
    <footer className="relative bg-[#0a0a1f]/70 backdrop-blur-md border-t border-white/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/home" className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-purple-500 bg-clip-text text-transparent mb-4 inline-block">
              <img src="/Cosmicport Logo-Dark.png" className="w-[150px] inline-block align-middle border-none rounded-none shadow-none h-auto" />
            </Link>
            <p className="text-gray-100 mb-6 leading-relaxed">Building the infrastructure for humanity's multi-planetary future through innovative technology and sustainable practices.</p>


            <div className="space-y-3 text-sm text-gray-100">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>2/3C/2, Ganesh Nagar Main Road, Thoothukudi 628008, TN, India</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>333 West San Carlos St, Suite 600, San Jose, CA 95110</span></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /><span>+91 461-4053348</span></div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /><span>contact@cosmicport.com</span></div>
            </div>
          </div>


          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mt-18 mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link: any) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-100 hover:text-white transition-colors duration-200 text-sm">{link.name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-200 text-sm">© {new Date().getFullYear()} Cosmicport. All rights reserved.</p>


          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a key={social.label} target='blank' href={social.href} aria-label={social.label} className="w-10 h-10 bg-white/25 hover:bg-white/25 backdrop-blur-sm rounded-full border border-white/40 flex items-center justify-center text-gray-100 hover:text-white transition-all duration-300">
                <social.icon className="w-5 h-5 flex justify-center items-center" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

const XLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 21 21"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <g transform="translate(3 3)">
      <path d="M12.6 0.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H0.316l5.733-6.57L0 0.75h5.063l3.495 4.633L12.601 0.75Zm-0.86 13.028h1.36L4.323 2.145H2.865z" />
    </g>
  </svg>
);
