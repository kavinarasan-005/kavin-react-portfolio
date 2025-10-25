import { useRef } from 'react'
import emailjs from 'emailjs-com'
import { motion } from 'framer-motion'

export default function Contact() {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()
    emailjs.sendForm('your_service_id', 'your_template_id', form.current, 'your_public_key')
      .then(() => alert('Message sent!'), err => alert('Failed to send: ' + err.text))
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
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
          Let's Talk
        </h2>
        <p className='text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed'>
          Got a question, proposal, project, or want to work together on something?
        </p>
      </motion.div>
      
      <motion.div variants={itemVariants} className='max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16'>
          <motion.div 
            className='bg-gray-50 rounded-2xl p-8'
            whileHover={{ y: -4 }}
          >
            <h3 className='text-2xl font-bold mb-8 text-gray-900 flex items-center gap-4'>
              <span className='w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-lg font-bold'>
                💬
              </span>
              Contact Information
            </h3>
            <div className='space-y-6'>
              <div className='flex items-center gap-4 group'>
                <div className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg'>
                  📧
                </div>
                <a href='mailto:kavinarasan2019@gmail.com' className='text-gray-600 hover:text-blue-600 transition-colors duration-300 text-lg'>
                  kavinarasan2019@gmail.com
                </a>
              </div>
              <div className='flex items-center gap-4 group'>
                <div className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg'>
                  📱
                </div>
                <a href='tel:+917358517961' className='text-gray-600 hover:text-blue-600 transition-colors duration-300 text-lg'>
                  +91-7358517961
                </a>
              </div>
              <div className='flex items-center gap-4 group'>
                <div className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg'>
                  💼
                </div>
                <a href='https://linkedin.com/in/kavinarasan' target='_blank' rel='noopener noreferrer' className='text-gray-600 hover:text-blue-600 transition-colors duration-300 text-lg'>
                  LinkedIn Profile
                </a>
              </div>
              <div className='flex items-center gap-4'>
                <div className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg'>
                  🎓
                </div>
                <span className='text-gray-600 text-lg'>ABV-Indian Institute of Information Technology and Management, Gwalior</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className='bg-gray-50 rounded-2xl p-8'
            whileHover={{ y: -4 }}
          >
            <h3 className='text-2xl font-bold mb-8 text-gray-900 flex items-center gap-4'>
              <span className='w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-lg font-bold'>
                🎯
              </span>
              What I'm Looking For
            </h3>
            <div className='space-y-4'>
              {[
                'Product Management opportunities',
                'UI/UX Design roles',
                'Software Development positions',
                'Creative design projects',
                'Internship opportunities'
              ].map((item, index) => (
                <div key={index} className='flex items-center gap-3'>
                  <span className='text-blue-500 text-lg'>•</span>
                  <span className='text-gray-600 text-lg'>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-3xl mx-auto'
        >
          <h3 className='text-2xl font-bold mb-8 text-center text-gray-900'>Send me a message</h3>
          <form ref={form} onSubmit={sendEmail} className='space-y-6'>
            <div>
              <input 
                name='name' 
                placeholder='Your Name' 
                className='w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg' 
                required 
              />
            </div>
            <div>
              <input 
                name='email' 
                type='email' 
                placeholder='Your Email' 
                className='w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg' 
                required 
              />
            </div>
            <div>
              <textarea 
                name='message' 
                placeholder='Message' 
                rows={4}
                className='w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none text-lg' 
                required 
              />
            </div>
            <motion.button 
              type='submit' 
              className='w-full bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl'
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
