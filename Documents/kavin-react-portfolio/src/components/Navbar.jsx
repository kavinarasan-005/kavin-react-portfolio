import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#widgets', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#templates', label: 'Work' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ]

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      <div className='max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-between items-center'>
        <motion.h1 
          className='text-2xl font-bold tracking-tight text-gray-900'
          whileHover={{ scale: 1.05 }}
        >
          Kavin Arasan
        </motion.h1>
        
        <div className='hidden md:flex space-x-8'>
          {navItems.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className='text-gray-600 hover:text-gray-900 transition-colors duration-300 font-medium relative group'
              whileHover={{ y: -2 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.label}
              <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full'></span>
            </motion.a>
          ))}
        </div>

        <motion.button
          className='px-6 py-2 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-colors duration-300'
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get in touch
        </motion.button>
      </div>
    </motion.nav>
  )
}
