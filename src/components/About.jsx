import { useRef, useEffect, useState } from 'react'
import './About.css'
import fotoDiri from '../assets/pictures/foto diri.png'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <div className="about" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={`about-content ${isVisible ? 'visible' : ''}`}>
          <div className="about-image">
            <div className="image-wrapper">
              <img 
                src={fotoDiri} 
                alt="Profile" 
                loading="lazy"
              />
              <div className="image-overlay"></div>
            </div>
          </div>
          <div className="about-text">
            <div className="about-card">
              <h3>Hello!</h3>
              <p>
                I am a highly motivated individual and eternal optimist devoted to creating 
                clear, concise, and captivating designs that speak directly to the target audience. 
                With a passion for web development and user experience, I strive to build 
                applications that are both functional and beautiful.
              </p>
              <p>
                My journey in technology started during my studies, and I've been continuously 
                learning and growing ever since. I believe in writing clean, maintainable code 
                and creating intuitive user interfaces that make a difference.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>
              
              <div className="about-info">
                <div className="info-item">
                  <span className="info-label">📍 Domisili:</span>
                  <span className="info-value">Surabaya, Indonesia</span>
                </div>
                <div className="info-item">
                  <span className="info-label">🎓 Pendidikan:</span>
                  <span className="info-value">D4 Manajemen Informatika</span>
                </div>
                <div className="info-item">
                  <span className="info-label">💼 Fokus Bidang:</span>
                  <span className="info-value">Web Development & UI/UX Design</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
