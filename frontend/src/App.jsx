import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [projects, setProjects] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    // Make sure this points directly to your live hosted Render backend URL!
    axios.get('https://visaal-portfolio-backend.onrender.com/api/projects')
      .then(response => setProjects(response.data))
      .catch(error => console.error("Error communicating with Atlas Server:", error));
  }, []);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      
      {/* Navigation */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 60px',
        background: 'rgba(3, 7, 18, 0.65)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-glow)'
      }}>
        <div style={{ fontWeight: '800', fontSize: '1.4rem', letterSpacing: '-0.5px', background: 'linear-gradient(to right, var(--accent-cyan), var(--accent-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          VISAAL.ENGINEERING
        </div>
        <div style={{ display: 'flex', gap: '30px' }}>
          {['About', 'Timeline', 'Skills', 'Projects'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}
               onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'}
               onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <header id="about" style={{ maxWidth: '1200px', margin: '0 auto', padding: '120px 40px 80px 40px', textAlign: 'left', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', background: 'rgba(6, 182, 212, 0.08)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(6, 182, 212, 0.15)' }}>
            Available for Core Engineering & Dev Roles
          </span>
          <h1 style={{ fontSize: '4.5rem', fontWeight: '800', margin: '20px 0 10px 0', lineHeight: '1.1', letterSpacing: '-1.5px' }}>
            Engineering solutions across <span style={{ background: 'linear-gradient(to right, var(--accent-cyan), #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Software & Hardware.</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8', maxWidth: '700px', margin: '20px 0 35px 0' }}>
            A committed professional with a keen eye for detail and effective problem-solving skills. Motivated to contribute positively in collaborative settings and support successful project delivery. Actively cross-linking embedded electronics systems engineering with robust full-stack web ecosystem frameworks.
          </p>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="mailto:visaal2405@gmail.com" style={{ background: 'linear-gradient(135deg, var(--accent-cyan), #2563eb)', color: '#fff', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '0.95rem', boxShadow: '0 4px 20px rgba(6, 182, 212, 0.25)' }}>
              Initiate Contact
            </a>
            <a href="https://github.com/VISAAL24" target="_blank" rel="noreferrer" style={{ border: '1px solid var(--border-glow)', background: 'var(--bg-card)', color: 'var(--text-main)', padding: '14px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem' }}>
              Explore Repositories
            </a>
          </div>
        </div>
        
        {/* Code Visual Card */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-glow)', borderRadius: '16px', padding: '25px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', color: '#34d399', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '15px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#fbbf24' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
          </div>
          <p style={{ margin: '0 0 5px 0', color: 'var(--text-muted)' }}>// Technical Identity Integration</p>
          <p style={{ margin: '0 0 5px 0' }}><span style={{ color: '#f472b6' }}>const</span> profile = &#123;</p>
          <p style={{ margin: '0 0 5px 0', paddingLeft: '15px' }}>name: <span style={{ color: '#38bdf8' }}>'VISAAL M'</span>,</p>
          <p style={{ margin: '0 0 5px 0', paddingLeft: '15px' }}>focus: [<span style={{ color: '#fbbf24' }}>'Embedded Systems'</span>, <span style={{ color: '#fbbf24' }}>'Web Dev'</span>],</p>
          <p style={{ margin: '0 0 5px 0', paddingLeft: '15px' }}>institution: <span style={{ color: '#38bdf8' }}>'Kongu Engineering'</span>,</p>
          <p style={{ margin: '0 0 5px 0', paddingLeft: '15px' }}>cgpa: <span style={{ color: '#a855f7' }}>8.2</span></p>
          <p style={{ margin: '0' }}>&#125;;</p>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px 100px 40px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '60px' }}>
          
          <section id="timeline" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-glow)', borderRadius: '16px', padding: '35px', backdropFilter: 'blur(10px)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: 0, marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: 'var(--accent-cyan)' }}>■</span> Education & Industry Exposure
            </h2>
            <div style={{ position: 'relative', borderLeft: '2px solid rgba(6, 182, 212, 0.2)', paddingLeft: '25px', marginLeft: '5px' }}>
              <div style={{ position: 'absolute', top: '2px', left: '-6px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></div>
              <h3 style={{ fontSize: '1.15rem', margin: '0 0 5px 0', color: 'var(--text-main)' }}>Kongu Engineering College, Erode</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>B.E. Electronics and Communication Engineering (2023 - 2027)</p>
              <p style={{ margin: '8px 0 0 0', fontSize: '0.95rem', color: 'var(--accent-cyan)', fontWeight: '600' }}>Current standing: 8.2 CGPA (till 5th Semester)</p>
            </div>

            <div style={{ position: 'relative', borderLeft: '2px solid rgba(6, 182, 212, 0.2)', paddingLeft: '25px', marginLeft: '5px', marginTop: '30px' }}>
              <div style={{ position: 'absolute', top: '2px', left: '-6px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-purple)', boxShadow: '0 0 10px var(--accent-purple)' }}></div>
              <h3 style={{ fontSize: '1.15rem', margin: '0 0 5px 0', color: 'var(--text-main)' }}>In-Plant Training: Agni Steels Private Limited</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Gained practical exposure to industrial systems engineering and workflows.</p>
              <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Dec 2024 - Jan 2025</p>
            </div>
            
            <div style={{ marginTop: '30px', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(6, 182, 212, 0.1))', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '20px' }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '5px' }}>🏆</div>
              <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.5', color: '#e5e7eb' }}>
                <strong>Hackathon Honors:</strong> Secured 2nd Prize in the 30 Hours Hackathon, organized by the ECE Association and IETE Student Forum (Mar 2026).
              </p>
            </div>
          </section>

          {/* Skills Matrix */}
          <section id="skills" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-glow)', borderRadius: '16px', padding: '35px', backdropFilter: 'blur(10px)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: 0, marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: 'var(--accent-purple)' }}>■</span> Skills & Certifications Matrix
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { title: "Core Programming", skills: "C, Java, Python, JavaScript" },
                { title: "Tools & Architectures", skills: "Proteus, GitHub, MySQL, MongoDB, Express.js, React.js, Node.js (MERN Stack)" },
                { title: "Professional Credentials", skills: "Oracle Java Foundation (2025) • Advanced Embedded Systems Design using STM32 & RTOS (2026)" },
                { title: "Soft Skills", skills: "Problem-Solving, Adaptability, Time Management, Active Listening" }
              ].map((stack, idx) => (
                <div key={idx} style={{ padding: '12px 15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px' }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#c084fc', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stack.title}</h4>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '500', lineHeight: '1.4' }}>{stack.skills}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Projects Registry Container */}
        <section id="projects">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: 0, letterSpacing: '-0.5px' }}>
              Dynamic Project Registries
            </h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Streaming live data blocks directly from MongoDB Atlas Cloud
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            {projects.map((project) => {
              const isHovered = hoveredCard === project._id;
              const isSoftware = project.category === 'Software';
              
              return (
                <div 
                  key={project._id}
                  onMouseEnter={() => setHoveredCard(project._id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    padding: '35px',
                    borderRadius: '16px',
                    border: '1px solid ' + (isHovered ? 'rgba(255,255,255,0.15)' : 'var(--border-glow)'),
                    boxShadow: isHovered ? ('0 20px 40px -15px ' + (isSoftware ? 'var(--software-glow)' : 'var(--hardware-glow)')) : 'none',
                    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backdropFilter: 'blur(10px)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {isHovered && (
                    <div style={{
                      position: 'absolute', top: '-100px', right: '-100px',
                      width: '200px', height: '200px', borderRadius: '50%',
                      background: isSoftware ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                      filter: 'blur(90px)', opacity: 0.3, pointerEvents: 'none'
                    }}></div>
                  )}

                  <div>
                    <span style={{
                      fontSize: '0.7rem',
                      background: isSoftware ? 'rgba(14, 165, 233, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                      color: isSoftware ? '#38bdf8' : '#4ade80',
                      border: '1px solid ' + (isSoftware ? 'rgba(14, 165, 233, 0.2)' : 'rgba(34, 197, 94, 0.2)'),
                      padding: '4px 12px',
                      borderRadius: '20px',
                      textTransform: 'uppercase',
                      fontWeight: '700',
                      letterSpacing: '1px'
                    }}>
                      {project.category}
                    </span>

                    <h3 style={{ margin: '20px 0 10px 0', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.3px' }}>
                      {project.title}
                    </h3>
                    
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '25px' }}>
                      {project.techStack.map((tech, i) => (
                        <span key={i} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: 'var(--text-main)', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '4px 10px', borderRadius: '6px' }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: isSoftware ? 'var(--accent-cyan)' : '#4ade80', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '600', display: 'inline-flex', alignItems: 'center' }}>
                      Analyze Blueprint Code <span style={{ marginLeft: '5px' }}>→</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer style={{ background: 'var(--bg-darker)', borderTop: '1px solid var(--border-glow)', padding: '30px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <div>&copy; 2026 Visaal M. System Operational.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}></div>
          Connected Securely via Atlas Cloud Global Cluster
        </div>
      </footer>

    </div>
  );
}

export default App;