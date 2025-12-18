'use client'
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'


export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = [
    { name: 'Mach Blue', href: '/machblue' },
    { name: 'Cryonix', href: '/cryonix' },
    { name: 'Team', href: '/team' },
     {name: ' News',href:'/blog'},
    {name: 'Careers', href: '/careers'},
    { name: 'Contact Us', href: '/contactus' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a1f]/70 backdrop-blur-md border-b border-white/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">  
          <div className="flex items-center justify-center">
            <Link href='/'>
            <img src="/Cosmicport Logo-Dark.png" className="w-[150px] inline-block space-x-10 border-none rounded-none shadow-none h-auto" />
            </Link>
          </div>


          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link key={link.name} href={link.href} className="text-gray-100 hover:text-white transition-colors duration-200 text-m  font-medium">
                {link.name}
              </Link>
            ))}
          </div>


          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-100 hover:text-white" aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>


        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/40">
            <div className="flex flex-col space-y-4">
              {navLinks.map(link => (
                <Link key={link.name} href={link.href} className="text-gray-100 hover:text-white transition-colors duration-200 text-sm font-medium" onClick={() => setIsOpen(false)}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}