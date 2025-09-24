import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Eye, Heart, Star } from 'lucide-react'
import aboutUsImage from '../assets/about-us-image.jpg'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
        >
          <h2>About SVM Dharwad</h2>
          <p>Setting A Foundation Of The Future</p>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
          >
            <h3>Excellence in Pre-University Education</h3>
            <p>
              SVM Dharwad PU Science College, established with a vision to provide quality education, 
              is a premier pre-university institution located in Dharwad, Karnataka. We are dedicated 
              to nurturing the intellectual, social, emotional and physical growth of each student, 
              fostering a love of learning that lasts a lifetime.
            </p>
            <p>
              From holistic learning to academic excellence, we are dedicated to give students a solid 
              foundation today so they can rise as energetic, ambitious and promising individuals tomorrow. 
              Our focus is on developing critical thinking, scientific temperament, and leadership qualities 
              that will serve our students throughout their lives.
            </p>
          </motion.div>

          <motion.div 
            className="about-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <img 
              src={aboutUsImage} 
              alt="SVM Dharwad College Campus" 
              className="about-img"
            />
            <div className="image-overlay">
              <h4>Our Beautiful Campus</h4>
              <p>Modern infrastructure for holistic learning</p>
            </div>
          </motion.div>
        </div>

        <div className="values-grid">
          <motion.div 
            className="value-card"
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ ...fadeInUp.transition, delay: 0.8 }}
          >
            <div className="value-icon">
              <Target size={40} />
            </div>
            <h4>Our Mission</h4>
            <p>
              To provide quality pre-university education that develops scientific thinking, 
              critical analysis, and prepares students for higher education and future careers.
            </p>
          </motion.div>

          <motion.div 
            className="value-card"
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ ...fadeInUp.transition, delay: 1 }}
          >
            <div className="value-icon">
              <Eye size={40} />
            </div>
            <h4>Our Vision</h4>
            <p>
              To be recognized as a leading pre-university institution that nurtures 
              academic excellence, innovation, and character development in every student.
            </p>
          </motion.div>

          <motion.div 
            className="value-card"
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ ...fadeInUp.transition, delay: 1.2 }}
          >
            <div className="value-icon">
              <Heart size={40} />
            </div>
            <h4>Our Values</h4>
            <p>
              Integrity, excellence, innovation, respect, and community service form 
              the foundation of our educational philosophy and institutional culture.
            </p>
          </motion.div>

          <motion.div 
            className="value-card"
            initial={fadeInUp.initial}
            animate={isInView ? fadeInUp.animate : fadeInUp.initial}
            transition={{ ...fadeInUp.transition, delay: 1.4 }}
          >
            <div className="value-icon">
              <Star size={40} />
            </div>
            <h4>Our Commitment</h4>
            <p>
              Dedicated to providing personalized attention, modern facilities, 
              and comprehensive support to help every student achieve their potential.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="chairman-message"
          initial={fadeInUp.initial}
          animate={isInView ? fadeInUp.animate : fadeInUp.initial}
          transition={{ ...fadeInUp.transition, delay: 1.6 }}
        >
          <div className="message-content">
            <h3>From The Principal's Desk</h3>
            <blockquote>
              "Building this institution has been a journey of dedication and perseverance. 
              Our primary goal is to nurture and bring forth the hidden potential of students 
              from our region. At SVM, we focus on the holistic development of every student, 
              ensuring they receive a well-rounded education that prepares them for success 
              in their chosen fields."
            </blockquote>
            <cite>- Principal, SVM Dharwad PU Science College</cite>
          </div>
        </motion.div>

        {/* Boarding School Facilities */}
        <motion.div 
          className="boarding-facilities"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          <h3>Boarding School Facilities</h3>
          <p className="boarding-intro">
            We provide comprehensive boarding facilities where students can stay, study, and thrive in a safe, 
            nurturing environment with all necessary amenities for holistic development.
          </p>
          
          <div className="facilities-grid">
            <div className="facility-item">
              <div className="facility-icon">🏠</div>
              <h4>Comfortable Accommodation</h4>
              <p>Well-furnished dormitories with proper ventilation, study tables, and storage facilities for a home-like experience.</p>
            </div>
            
            <div className="facility-item">
              <div className="facility-icon">🍽️</div>
              <h4>Spacious Dining Hall</h4>
              <p>Modern, hygienic dining facility serving nutritious, balanced meals prepared by experienced chefs with varied menu options.</p>
            </div>
            
            <div className="facility-item">
              <div className="facility-icon">📚</div>
              <h4>Study & Recreation Areas</h4>
              <p>Dedicated study rooms, library access, and recreational facilities to ensure balanced academic and personal growth.</p>
            </div>
            
            <div className="facility-item">
              <div className="facility-icon">🏥</div>
              <h4>Health & Safety</h4>
              <p>24/7 medical support, trained wardens, and comprehensive safety measures to ensure student well-being at all times.</p>
            </div>
            
            <div className="facility-item">
              <div className="facility-icon">🏃</div>
              <h4>Sports & Activities</h4>
              <p>Indoor and outdoor sports facilities, cultural activities, and extracurricular programs for complete personality development.</p>
            </div>
            
            <div className="facility-item">
              <div className="facility-icon">🔒</div>
              <h4>Secure Environment</h4>
              <p>Gated campus with CCTV surveillance, trained security staff, and strict entry protocols ensuring complete safety and security.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About