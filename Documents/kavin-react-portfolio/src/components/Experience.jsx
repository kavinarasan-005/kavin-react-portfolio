import { motion } from 'framer-motion'

export default function Experience() {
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
          Experience
        </h2>
        <p className='text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed'>
          The Road So Far: My Experiences, Challenges, and Milestones
        </p>
      </motion.div>
      
      <motion.div variants={itemVariants} className='space-y-16'>
        {/* Work Experience */}
        <div>
          <h3 className='text-3xl font-bold mb-12 text-center text-gray-900'>Work Experience</h3>
          <div className='space-y-8'>
            <motion.div 
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100'
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className='flex items-start gap-6'>
                <div className='w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl'>
                  💼
                </div>
                <div className='flex-1'>
                  <div className='flex flex-col md:flex-row md:justify-between md:items-start mb-4'>
                    <h4 className='text-2xl font-bold text-gray-900'>IT Intern</h4>
                    <span className='text-blue-600 font-semibold text-lg'>May 2025 - July 2025</span>
                  </div>
                  <p className='text-blue-600 font-bold text-xl mb-6'>Eros Group • Dubai, UAE</p>
                  <ul className='space-y-4'>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-blue-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Built 3 internal modules for Crossword ERP using C#, .NET, and SQL Server, including an IT Help Request form with billing and edit features</span>
                    </li>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-blue-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Automated vendor management: Created a Windows Service to track 100+ vendor expiries in MySQL and send automated email alerts with CSV reports</span>
                    </li>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-blue-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Developed a Classic ASP Excel upload tool for dynamic, multi-table SQL inserts with transaction control</span>
                    </li>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-blue-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Visualized Excel-based vendor data through interactive Power BI dashboards covering sales, stock, and item categories</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Positions of Responsibility */}
        <div>
          <h3 className='text-3xl font-bold mb-12 text-center text-gray-900'>Positions of Responsibility</h3>
          <div className='space-y-8'>
            <motion.div 
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100'
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className='flex items-start gap-6'>
                <div className='w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl'>
                  🎨
                </div>
                <div className='flex-1'>
                  <div className='flex flex-col md:flex-row md:justify-between md:items-start mb-4'>
                    <h4 className='text-2xl font-bold text-gray-900'>Design Team Lead</h4>
                    <span className='text-purple-600 font-semibold text-lg'>March 2024</span>
                  </div>
                  <p className='text-purple-600 font-bold text-xl mb-6'>Aurora 2024 - Cultural Fest, IIITM • Gwalior, MP</p>
                  <ul className='space-y-4'>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-purple-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Led a 6-member design team to create 25+ event posters and 3 sponsorship brochures, boosting event visibility</span>
                    </li>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-purple-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Planned and executed 10+ promotional campaigns across social media and campus, contributing to a 30% increase in event participation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100'
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className='flex items-start gap-6'>
                <div className='w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl'>
                  📸
                </div>
                <div className='flex-1'>
                  <div className='flex flex-col md:flex-row md:justify-between md:items-start mb-4'>
                    <h4 className='text-2xl font-bold text-gray-900'>Design Team Member and Photographer/Videographer</h4>
                    <span className='text-green-600 font-semibold text-lg'>Dec. 2022</span>
                  </div>
                  <p className='text-green-600 font-bold text-xl mb-6'>Uthaan (Recreational and Journalism Club), IIITM • Gwalior, MP</p>
                  <ul className='space-y-4'>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-green-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Designed 30+ posters and flyers for college events, clubs, and social initiatives</span>
                    </li>
                    <li className='text-gray-600 flex items-start gap-3 text-lg'>
                      <span className='text-green-500 text-xl mt-1'>•</span>
                      <span className='leading-relaxed'>Captured and edited photos/videos for 10+ events, increasing engagement on club social media by 40%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
