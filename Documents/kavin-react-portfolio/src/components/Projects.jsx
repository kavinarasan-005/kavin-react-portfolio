import { motion } from 'framer-motion'
import projects from '../data/projects.json'
import { useState } from 'react'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const filtered = projects.filter(p => filter === 'All' || p.tags.includes(filter))

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.section
      className='py-24 px-6 md:px-12 max-w-7xl mx-auto'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className='text-center mb-16'>
        <h2 className='text-8xl md:text-9xl font-black tracking-[-0.02em] leading-[0.9] text-gray-900 mb-8'>
          Featured Work
        </h2>
        <p className='text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed'>
          My Journey of Growth, Innovation and Continuous Learning
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className='mb-12 flex flex-wrap justify-center gap-4'>
        {['All', 'Product', 'UX'].map(tag => (
          <motion.button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              filter === tag 
                ? 'bg-gray-900 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tag}
          </motion.button>
        ))}
      </motion.div>

      <motion.div 
        className='grid grid-cols-1 lg:grid-cols-2 gap-8'
        variants={containerVariants}
      >
        {filtered.map((p, i) => (
          <motion.div 
            key={i} 
            className='group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100'
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className='mb-6'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300'>
                  {p.title}
                </h3>
                <div className='w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg'>
                  🚀
                </div>
              </div>
              
              <div className='flex items-center gap-3 text-sm text-gray-500 mb-4'>
                <span className='bg-gray-100 px-3 py-1 rounded-full'>{p.context}</span>
                <span className='text-gray-300'>•</span>
                <span>{p.date}</span>
              </div>
              
              <p className='text-gray-600 leading-relaxed mb-6'>{p.description}</p>
            </div>
            
            <div className='mb-6'>
              <h4 className='font-bold text-lg mb-4 text-gray-900 flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-500 rounded-full'></span>
                Key Achievements:
              </h4>
              <ul className='space-y-3'>
                {p.achievements.map((achievement, index) => (
                  <li key={index} className='text-gray-600 flex items-start gap-3'>
                    <span className='text-blue-500 text-lg mt-0.5'>•</span>
                    <span className='leading-relaxed'>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className='flex flex-wrap gap-2'>
              {p.tags.map((tag, index) => (
                <span 
                  key={index}
                  className='px-4 py-2 text-sm font-medium bg-blue-50 text-blue-600 rounded-full border border-blue-100 hover:bg-blue-100 transition-all duration-300'
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}