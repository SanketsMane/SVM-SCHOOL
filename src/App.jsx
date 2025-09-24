import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Facilities from './components/Facilities'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="loader">
        <div className="loader-content">
          <img src="/svm-latest-logo.png" alt="SVM Dharwad Logo" className="loader-logo" />
          <div className="loader-spinner"></div>
          <p>Excellence in Education</p>
        </div>
      </div>
    )
  }

  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
