import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const containerRef = useRef()

  return (
    <motion.section
      className='relative w-full min-h-screen flex items-center justify-center px-6 md:px-12 pt-20 bg-white'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div
        ref={containerRef}
        className='text-center max-w-7xl mx-auto'
      >
        {/* Chronicle-style main title */}
        <motion.div 
          className='mb-12'
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className='text-8xl md:text-9xl lg:text-[12rem] font-black tracking-[-0.02em] mb-8 leading-[0.9] text-gray-900'>
            Every great developer
          </h1>
          <h2 className='text-8xl md:text-9xl lg:text-[12rem] font-black tracking-[-0.02em] leading-[0.9] text-gray-900'>
            starts with a <span className="text-blue-600">vision</span>
          </h2>
        </motion.div>

        {/* Chronicle-style subtitle */}
        <motion.div 
          className='mb-16 max-w-4xl mx-auto'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className='text-3xl md:text-4xl font-light text-gray-600 leading-[1.2] mb-8'>
            Create stunning digital experiences. No design skills required.
          </p>
          <p className='text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed'>
            Building thoughtful products with clean UX and automated logic. 
            Crafting digital experiences at the intersection of technology, design & innovation.
          </p>
        </motion.div>

        {/* Chronicle-style CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.a
            href='#contact'
            className='px-8 py-4 bg-gray-900 text-white rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Try for free
          </motion.a>

          <motion.a
            href='#projects'
            className='flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-300 font-semibold text-lg'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Watch video</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Chronicle-style stats */}
        <motion.div 
          className="flex flex-wrap justify-center gap-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {[
            { label: 'Projects Completed', value: '15+' },
            { label: 'Years Experience', value: '3+' },
            { label: 'Technologies', value: '12+' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
            >
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Chronicle-style scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            className="w-6 h-12 border-2 border-gray-300 rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-3 bg-gray-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}
