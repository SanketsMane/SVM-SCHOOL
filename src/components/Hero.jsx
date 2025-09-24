import { motion } from 'framer-motion'
import { ArrowRight, Users, Award, BookOpen } from 'lucide-react'
import { useState, useEffect } from 'react'
import hero1 from '../assets/hero-1.png'
import hero2 from '../assets/hero-2.jpg'

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0)
  
  const heroImages = [hero1, hero2]

  console.log('Hero images loaded:', heroImages)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <img 
          src={heroImages[currentImage]}
          alt="SVM College Campus"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
            transition: 'opacity 1s ease-in-out',
            display: 'block'
          }}
          key={currentImage}
          onLoad={() => console.log('Image loaded successfully:', heroImages[currentImage])}
          onError={(e) => console.error('Image failed to load:', heroImages[currentImage], e)}
        />
        <div className="hero-overlay" />
      </div>
      
      <div className="container">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              SVM Academy Dharwad
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Pre-University Science College
            </motion.p>

            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Admissions
              </motion.button>
              
              <motion.button 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Contact Us
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="hero-dots">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentImage === index ? 'active' : ''}`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero