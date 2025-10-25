import { motion } from 'framer-motion'

export default function About() {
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
          Start with your raw
          <br />
          thoughts and ideas.
        </h2>
        <p className='text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed'>
          Choose a template, paste in a rough outline, or import existing content.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className='mb-16'>
        <div className='bg-gray-50 rounded-3xl p-12 max-w-4xl mx-auto'>
          <div className='text-center mb-8'>
            <h3 className='text-5xl font-black tracking-[-0.02em] text-gray-900 mb-6'>Watch Chronicle bring your story to life.</h3>
            <p className='text-xl text-gray-600'>
              Generate a well crafted presentation, with beautiful layouts that you can refine, share and present.
            </p>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <div className='bg-white rounded-2xl p-6 shadow-lg'>
              <div className='flex items-center gap-4 mb-4'>
                <div className='w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg'>
                  🎓
                </div>
                <div>
                  <h4 className='font-bold text-lg text-gray-900'>Education</h4>
                  <p className='text-sm text-gray-600'>ABV-IIITM Gwalior</p>
                </div>
              </div>
              <p className='text-gray-700 leading-relaxed'>
                Computer Science student passionate about building real products with clean UX, automated logic, and thoughtful design.
              </p>
            </div>
            
            <div className='bg-white rounded-2xl p-6 shadow-lg'>
              <div className='flex items-center gap-4 mb-4'>
                <div className='w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-bold text-lg'>
                  💻
                </div>
                <div>
                  <h4 className='font-bold text-lg text-gray-900'>Technical Skills</h4>
                  <p className='text-sm text-gray-600'>Full-Stack Development</p>
                </div>
              </div>
              <p className='text-gray-700 leading-relaxed'>
                C/C++, JavaScript, ASP.NET Core, C#, MySQL, React, Node.js, and modern web technologies.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
      
      <motion.div variants={itemVariants} className='mb-16'>
        <h3 className='text-3xl font-bold mb-8 text-center text-gray-900'>Technical Skills</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto'>
          <div className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold'>
                💻
              </div>
              <h4 className='font-bold text-gray-900'>Languages & Frameworks</h4>
            </div>
            <p className='text-gray-600 text-sm leading-relaxed'>C/C++, HTML, CSS, JavaScript, ASP.NET Core, C#, MySQL, MSSQL</p>
          </div>
          
          <div className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white text-sm font-bold'>
                🛠️
              </div>
              <h4 className='font-bold text-gray-900'>Tools & Platforms</h4>
            </div>
            <p className='text-gray-600 text-sm leading-relaxed'>Git, VS Code, Android Studio, Figma, Photoshop, Lightroom, Premiere Pro</p>
          </div>
          
          <div className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold'>
                🎨
              </div>
              <h4 className='font-bold text-gray-900'>Creative & Design</h4>
            </div>
            <p className='text-gray-600 text-sm leading-relaxed'>UI/UX, Wireframing, Usability Testing, Branding, Poster Design, Video Editing</p>
          </div>
          
          <div className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white text-sm font-bold'>
                📊
              </div>
              <h4 className='font-bold text-gray-900'>Product Management</h4>
            </div>
            <p className='text-gray-600 text-sm leading-relaxed'>User Experience, Prototyping, Product Design, Roadmapping, Prioritization</p>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
