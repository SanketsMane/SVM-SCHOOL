import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Facebook, Twitter, Instagram } from 'lucide-react'
import AdmissionForm from './AdmissionForm'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAdmissionFormOpen, setIsAdmissionFormOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const openAdmissionForm = () => setIsAdmissionFormOpen(true)
  const closeAdmissionForm = () => setIsAdmissionFormOpen(false)

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.header 
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Minimal Top Info Bar */}
      <div className="top-info">
        <div className="container">
          <div className="top-info-content">
            <span className="info-text">
              📞 +91 70197 73451 | ✉️ svmpucollege2024@gmail.com | 📍 Dharwad, Karnataka
            </span>
            <div className="social-icons">
              <a href="#"><Facebook size={14} /></a>
              <a href="#"><Twitter size={14} /></a>
              <a href="#"><Instagram size={14} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <motion.div 
              className="logo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <img src="/svm-latest-logo.png" alt="SVM Dharwad Logo" className="logo-image-only" />
            </motion.div>

            {/* Desktop Menu */}
            <ul className="nav-menu">
              {navItems.map((item, index) => (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a 
                    href={item.href}
                    className="nav-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.button 
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openAdmissionForm}
            >
              Admissions Open
            </motion.button>

            {/* Mobile Menu Button */}
            <button 
              className="mobile-menu-btn"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div 
        className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}
        initial={{ opacity: 0, x: '100%' }}
        animate={{ 
          opacity: isMenuOpen ? 1 : 0, 
          x: isMenuOpen ? '0%' : '100%' 
        }}
        transition={{ duration: 0.3 }}
      >
        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <motion.li 
              key={item.name}
              whileHover={{ x: 10 }}
            >
              <a 
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            </motion.li>
          ))}
          <li>
            <motion.button 
              className="mobile-cta-button"
              whileTap={{ scale: 0.95 }}
              onClick={openAdmissionForm}
            >
              Admissions Open
            </motion.button>
          </li>
        </ul>
      </motion.div>

      {/* Admission Form Modal */}
      <AdmissionForm 
        isOpen={isAdmissionFormOpen} 
        onClose={closeAdmissionForm} 
      />
    </motion.header>
  )
}

export default Header