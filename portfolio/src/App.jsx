import { useEffect, useState } from 'react'
import { projects, skills } from './data'
import profilePhoto from './assets/nidhi.jpeg'
import './App.css'

const technicalSkills = [
  'UI/UX Implementation',
  'Full Stack Development',
  'Computer Networking',
  'Cybersecurity Fundamentals',
  'Software Testing Fundamentals',
]

function SocialIcon({ name }) {
  if (name === 'GitHub') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.6 22c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C16.7 5 17.7 5.3 17.7 5.3c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.3.8 1 .8 2v2.9c0 .3.2.7.8.6A11.3 11.3 0 0 0 12 .7Z" /></svg>
  if (name === 'LinkedIn') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.5a2.1 2.1 0 1 1-4.2 0 2.1 2.1 0 0 1 4.2 0ZM1.2 8h4v12.8h-4V8Zm6.5 0h3.8v1.7h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6v7.2h-4v-6.4c0-1.5 0-3.5-2.1-3.5s-2.4 1.6-2.4 3.4v6.5h-3.9V8Z" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formState, setFormState] = useState('idle')
  const [formError, setFormError] = useState('')

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    const updateActiveSection = () => {
      const headerOffset = 100
      const current = sections.filter((section) => section.getBoundingClientRect().top <= headerOffset).at(-1)
      if (current) setActiveSection(current.id)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  const navigate = (id) => { setMenuOpen(false); setActiveSection(id); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
const submitForm = async (event) => {
  event.preventDefault()
  setFormState('loading')
  setFormError('')

  const data = Object.fromEntries(new FormData(event.target).entries())

  try {
    const res = await fetch('http://192.168.1.102:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const result = await res.json().catch(() => ({}))

    if (res.ok && result.success) {
      setFormState('success')
      event.target.reset()
    } else {
      setFormState('error')
      setFormError(result.message || 'Something went wrong. Please try again.')
    }
  } catch (err) {
    setFormState('error')
    setFormError('Could not reach the server. Please make sure the backend is running.')
  }
}
  return (
    <div className="app dark">
      <header className="site-header"><button className="brand" onClick={() => navigate('home')}>Portfolio</button><nav className={menuOpen ? 'nav open' : 'nav'}>{[['home', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['contact', 'Contact']].map(([id, label]) => <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => navigate(id)}>{label}</button>)}</nav><div className="header-actions"><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button></div></header>
      <main>
        <section id="home" className="hero-section"><div className="hero-copy"><h1><strong>Nidhi U Kulal,</strong></h1><p className="hero-subtitle"><em>Computer Science Student x Tech Enthusiast</em></p><p className="hero-text">Hey, I'm Nidhi, a Computer Science Engineering Student passionate about learning, building websites, and working on practical software projects. I focus on developing clean web applications, understanding databases, and applying my coding skills to create real-world solutions. Nice to virtually meet you.</p><p className="hero-text">Apart from my coursework and web development, I am deeply passionate about cybersecurity. I also enjoy participating in hackathons, experimenting with new tools, and collaborating on student projects. It'll be nice to connect with you via the social links below.</p><div className="social-row"><a className="social-icon" href="https://github.com/Nidhikulal" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><SocialIcon name="GitHub" /></a><a className="social-icon" href="https://www.linkedin.com/in/nidhi-u-kulal-891186330" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><SocialIcon name="LinkedIn" /></a><a className="social-icon" href="https://www.instagram.com/nidhiii_kulal?igsi=ODRiN3dleDlhd2d5" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><SocialIcon name="Instagram" /></a></div></div><div className="code-visual"><img src={profilePhoto} alt="Nidhi U Kulal" /></div></section>
        <section id="about" className="content-section about-section"><div className="technical-skills-heading"><h2>Technical Skills</h2></div><div className="technical-skills-grid">{technicalSkills.map((name) => <article className="technical-skill-card" key={name}><h3>{name}</h3></article>)}</div><h3 className="technology-stacks-title">Technology stacks</h3><div className="skill-grid">{skills.map((skill) => <div className={`skill-group ${skill.group.toLowerCase()}`} key={skill.group}><h3>{skill.group}</h3><div>{skill.items.map((item) => <span key={item} title={`${item} — technology in my toolkit`}>{item}</span>)}</div></div>)}</div></section>
        <section id="projects" className="content-section projects-section"><div className="section-heading"><div><h2 className="projects-title">My Projects</h2></div></div><div className="project-stack">{projects.map((project) => <article className="project-card" key={project.id}><span className="project-sparkle sparkle-one" aria-hidden="true"></span><span className="project-sparkle sparkle-two" aria-hidden="true"></span><span className="project-sparkle sparkle-three" aria-hidden="true"></span><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></article>)}</div></section>
        <section id="contact" className="content-section contact-section"><div className="contact-grid"><div><h2>Contact Me</h2><p className="large-copy"><em>I’m always open to learning, connecting, and exploring new opportunities. Let’s connect!</em></p><div className="contact-details"><a href="mailto:nidhiuk2006@gmail.com"><small>Email</small><strong>nidhiuk2006@gmail.com ↗</strong></a><a href="https://www.linkedin.com/in/nidhi-u-kulal-891186330" target="_blank" rel="noreferrer"><small>LinkedIn</small><strong>View profile ↗</strong></a><div><small>Location</small><strong>Mangalore, Karnataka, India</strong></div></div></div><form onSubmit={submitForm}><label>Name<input required name="name" placeholder="Enter your full name" /></label><label>Email<input required type="email" name="email" placeholder="Enter your email id" /></label><label>Subject<input required name="subject" placeholder="How can I help?" /></label><label>Message<textarea required name="message" rows="4" placeholder="Tell me a little about it..." /></label><button className="primary-button" disabled={formState === 'loading'}>{formState === 'loading' ? 'Sending...' : 'Send message ↗'}</button>{formState === 'success' && <p className="form-success">Thanks! Your message has been sent — I'll get back to you soon.</p>}
        {formState === 'error' && <p className="form-error">{formError}</p>}</form></div></section>
      </main>
      <footer><div><button className="brand" onClick={() => navigate('home')}>Portfolio</button><p>Building. Learning. Creating.</p></div><p>© 2026 Nidhi U Kulal. All rights reserved.</p></footer>
    </div>
  )
}

export default App
