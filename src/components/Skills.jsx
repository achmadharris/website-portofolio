import { useState, useRef, useEffect } from 'react'
import './Skills.css'
import {
  SiCss3,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact
} from 'react-icons/si'
import { FaCode } from 'react-icons/fa'

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState(null)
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

  const skillCategories = {
    frontend: {
      title: 'Frontend',
      skills: [
        { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', Icon: SiCss3, color: '#1572B6' },
        { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
        { name: 'React', Icon: SiReact, color: '#61DAFB' }
      ]
    },
    backend: {
      title: 'Backend',
      skills: [
        { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
        { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
        { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
        { name: 'Python', Icon: SiPython, color: '#3776AB' },
        { name: 'MySQL', Icon: SiMysql, color: '#4479A1' }
      ]
    },
    tools: {
      title: 'Tools',
      skills: [
        { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
        { name: 'Git', Icon: SiGit, color: '#F05032' },
        { name: 'VS Code', Icon: FaCode, color: '#007ACC' },
        { name: 'Postman', Icon: SiPostman, color: '#FF6C37' }
      ]
    }
  }

  return (
    <div className="skills" ref={sectionRef} id="skills">
      <div className="container">
        <h2 className="section-title">
          <span className="code-icon">&lt;/&gt;</span> Skills
        </h2>
        <div className={`skills-content ${isVisible ? 'visible' : ''}`}>
          {Object.entries(skillCategories).map(([key, category], categoryIndex) => (
            <div key={key} className="skill-category" style={{ animationDelay: `${categoryIndex * 0.2}s` }}>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="skill-item"
                    style={{ animationDelay: `${(categoryIndex * 0.2) + (index * 0.1)}s` }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div 
                      className="skill-icon"
                      style={{ '--skill-color': skill.color, color: skill.color }}
                    >
                      <skill.Icon aria-hidden="true" focusable="false" />
                    </div>
                    <span className="skill-name">{skill.name}</span>
                    {hoveredSkill === skill.name && (
                      <div className="skill-tooltip">{skill.name}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills
