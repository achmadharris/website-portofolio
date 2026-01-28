import { useState, useRef, useEffect } from 'react'
import './Projects.css'
import eastYarnImage from '../assets/pictures/East-Yarn.png'
import runningKitchenImage from '../assets/pictures/running-kitchen.png'
import trainingWebsiteImage from '../assets/pictures/training-website.png'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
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

  const projects = [
    {
      id: 1,
      title: 'East Yarn – Toko Kain Keluarga Sejak 1995',
      description: `A company profile website for a family-owned fabric store that focuses on comfort, trust, and friendly service. The design uses a clean and minimal layout with soft green tones to create a warm, professional, and user-friendly experience for all audiences.`,
      tech: ['React', 'Node.js', 'Responsive Web Design', 'User-Centered Design'],
      category: 'web',
      thumbnail: eastYarnImage,
      link: 'https://east-yarn.vercel.app/',
      github: 'https://github.com/achmadharris/East-Yarn'
    },
    {
      id: 2,
      title: 'Running — Family Kitchen Accessories Brand Website',
      description: `Running is a brand website for a family-owned kitchen accessories business that focuses on clean, minimal, and affordable products. The website is designed to increase brand awareness, build customer trust, and encourage user interaction through product catalogs, free sample offers, educational articles, and WhatsApp consultation. The development emphasizes user experience, clear content structure, and a modern visual design.`,
      tech: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS'],
      category: 'web',
      thumbnail: runningKitchenImage,
      link: 'https://running-kitchen-web.vercel.app/',
      github: 'https://github.com/achmadharris/running-kitchen-web'
    },
    {
      id: 3,
      title: 'Training – Timeless Baseball Training Videos',
      description: 'Training – A classic and minimalist website designed to support customers and promote trusted baseball training videos, focusing on usability, credibility, and seamless purchasing',
      tech: ['React.js', 'JavaScript', 'CSS3', 'Vite', 'Responsive Design'],
      category: 'web',
      thumbnail: trainingWebsiteImage,
      link: 'https://training-website-rouge.vercel.app/',
      github: 'https://github.com/achmadharris/training-website'
    },

  ]

  const filters = []

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <div className="projects" ref={sectionRef} id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        
        <div className={`projects-content ${isVisible ? 'visible' : ''}`}>
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="project-card"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-thumbnail">
                  <img src={project.thumbnail} alt={project.title} loading="lazy" />
                  <div className="project-overlay">
                    <div className="project-actions">
                      <button className="action-btn" onClick={(e) => {
                        e.stopPropagation()
                        window.open(project.link, '_blank')
                      }}>
                        🔗 View
                      </button>
                      <button className="action-btn" onClick={(e) => {
                        e.stopPropagation()
                        window.open(project.github, '_blank')
                      }}>
                        💻 Code
                      </button>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <div className="project-modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>×</button>
            <img src={selectedProject.thumbnail} alt={selectedProject.title} />
            <div className="modal-info">
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <div className="modal-tech">
                {selectedProject.tech.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
              <div className="modal-actions">
                <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  View Project
                </a>
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
