import { useState, useRef, useEffect } from 'react'
import './Contact.css'
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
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

  const socialLinks = [
    { name: 'LinkedIn', Icon: FaLinkedin, url: 'https://www.linkedin.com/in/achmad-harris-abdillah-8872883a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', color: '#0077B5' },
    { name: 'GitHub', Icon: FaGithub, url: 'https://github.com/achmadharris', color: '#333' },
    { name: 'Instagram', Icon: FaInstagram, url: 'https://www.instagram.com/harisz.026/#', color: '#E4405F' },
    { name: 'Email', Icon: FaEnvelope, url: 'mailto:mdnharits@gmail.com', color: '#EA4335' }
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate form submission (replace with actual API call)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // In production, replace with actual email service integration
      // Example: EmailJS, Formspree, or your own backend API
      console.log('Form submitted:', formData)
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hello! I would like to get in touch with you.')
    const phoneNumber = '6282134655170' // Replace with your WhatsApp number
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <div className="contact" ref={sectionRef} id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className={`contact-content ${isVisible ? 'visible' : ''}`}>
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to be part of your visions. Feel free to reach out to me.
            </p>
            
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  style={{ '--social-color': social.color }}
                >
                  <span className="social-icon"><social.Icon /></span>
                  <span className="social-name">{social.name}</span>
                </a>
              ))}
            </div>

            <button className="whatsapp-btn" onClick={openWhatsApp}>
              <span>💬</span> Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
