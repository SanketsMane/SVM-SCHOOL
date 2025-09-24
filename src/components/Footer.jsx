import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Academic Programs', href: '#programs' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Admissions', href: '#contact' },
  ]

  const programs = [
    { name: 'PCMB', href: '#programs' },
    { name: 'PCM', href: '#programs' },
    { name: 'CBM', href: '#programs' },
  ]

  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#', color: 'blue' },
    { icon: <Twitter size={20} />, href: '#', color: 'sky' },
    { icon: <Instagram size={20} />, href: '#', color: 'pink' },
    { icon: <Linkedin size={20} />, href: '#', color: 'indigo' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <img src="/svm-latest-logo.png" alt="SVM Dharwad Logo" className="footer-logo-image" />
            </div>
            <p>
              SVM Dharwad PU Science College is a premier pre-university institution 
              dedicated to nurturing the intellectual, social, emotional and physical 
              growth of each student, fostering a love of learning that lasts a lifetime.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`social-link ${social.color}`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href}>{link.name}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4>Academic Programs</h4>
            <ul>
              {programs.map((program, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <a href={program.href}>{program.name}</a>
                </motion.li>
              ))}
            </ul>
            <div className="admission-highlight">
              <h5>🎓 Admissions Open!</h5>
              <p>Limited seats available</p>
            </div>
          </motion.div>

          <motion.div 
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h4>Contact Info</h4>
            <div className="contact-item">
              <MapPin size={16} />
              <div>
                <p>77/2, NH48, NH Service Road</p>
                <p>Singanahalli, Garag Hobli</p>
                <p>Dharwad, Karnataka 580011</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <div>
                <p>+91 70197 73451</p>
                <p>+91 84318 14638</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <div>
                <p>svmpucollege2024@gmail.com</p>
                <p>admissions@svmdharwad.edu.in</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 SVM Dharwad PU Science College. All rights reserved.</p>
            </div>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms & Conditions</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </motion.div>

        <motion.button
          className="scroll-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
        >
          <ArrowUp size={20} />
        </motion.button>
      </div>

      {/* Inspirational Banner */}
      <motion.div 
        className="inspiration-banner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        viewport={{ once: true }}
      >
        <div className="banner-content">
          <div className="inspiration-text">
            <span>Dedication</span>
            <span>Inspiration</span>
            <span>Success</span>
            <span>Excellence</span>
            <span>Innovation</span>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer