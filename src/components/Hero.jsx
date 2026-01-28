import { useState, useEffect } from 'react'
import './Hero.css'

const Hero = ({ scrollToSection }) => {
  const [displayedText, setDisplayedText] = useState('')
  const roles = ['Web Developer', 'UI/UX Designer', 'Full-Stack Developer', 'IT Student']
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100
    const currentRole = roles[currentRoleIndex]

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1))
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1))
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false)
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }, typeSpeed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, currentRoleIndex, roles])

  const handleDownloadCV = () => {
    // Create a simple CV file or link to actual CV
    const link = document.createElement('a')
    link.href = '/cv/CV_Achmad Harris Abdillah.pdf'
    link.download = 'CV-Achmad Harris Abdillah.pdf'
    link.click()
    // In production, replace with actual CV file path
  }

  return (
    <div className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hey, I'm</p>
            <h1 className="hero-name">
              <span className="name-highlight">Achmad Harris Abdillah</span>
            </h1>
            <h2 className="hero-role">
              <span className="typing-text">
                {displayedText}
                <span className="cursor">|</span>
              </span>
            </h2>
            <p className="hero-tagline">
              I help businesses grow by crafting amazing web experiences. 
              If you're looking for a developer that likes to get stuff done, let's talk.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={handleDownloadCV}
              >
                <span>📄</span> Download CV
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                <span>💬</span> Contact Me
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
