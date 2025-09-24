import React from 'react'

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: "PCMB",
      fullTitle: "Physics, Chemistry, Mathematics, Biology",
      description: "Comprehensive science program for medical and engineering aspirants.",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"]
    },
    {
      id: 2,
      title: "PCM",
      fullTitle: "Physics, Chemistry, Mathematics",
      description: "Engineering-focused program emphasizing mathematics and physical sciences.",
      subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science"]
    },
    {
      id: 3,
      title: "CBM",
      fullTitle: "Chemistry, Biology, Mathematics",
      description: "Life sciences program for students interested in biological and medical fields.",
      subjects: ["Chemistry", "Biology", "Mathematics", "Psychology"]
    }
  ]

  return (
    <section id="programs" className="programs">
      <div className="container">
        <div className="section-header">
          <h2>Academic Programs</h2>
          <p>Choose Your Path to Success</p>
        </div>

        <div className="programs-grid">
          {programs.map((program) => (
            <div key={program.id} className="program-card">
              <div className="program-header">
                <h3>{program.title}</h3>
                <p className="program-full-title">{program.fullTitle}</p>
              </div>
              
              <p className="program-description">{program.description}</p>
              
              <div className="program-subjects">
                <h4>Core Subjects</h4>
                <div className="subjects-list">
                  {program.subjects.map((subject, idx) => (
                    <span key={idx} className="subject-tag">{subject}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs