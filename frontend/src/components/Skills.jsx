import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'AI / ML',
      skills: [
        { name: 'Claude Code', customIcon: 'claude' },
        { name: 'LangChain', emoji: '🦜🔗' }, 
        { name: 'LangGraph', emoji: '🕸️' }, 
        { name: 'LangSmith', emoji: '🛡️' }, 
        { name: 'RAG', emoji: '🗄️' }, 
        { name: 'Hugging Face', devicon: 'devicon-python-plain' }, 
        { name: 'Transformers', emoji: '🤖' }, 
        { name: 'MCP Servers', emoji: '🔌' }, 
        { name: 'Pandas', devicon: 'devicon-pandas-plain' }, 
        { name: 'NumPy', devicon: 'devicon-numpy-plain' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Python', devicon: 'devicon-python-plain' }, 
        { name: 'FastAPI', devicon: 'devicon-fastapi-plain' }, 
        { name: 'Django', devicon: 'devicon-django-plain' }, 
        { name: 'Flask', devicon: 'devicon-flask-original' }, 
        { name: 'Pydantic', emoji: '✅' }, 
        { name: 'RESTful APIs', emoji: '🌐' }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', devicon: 'devicon-react-original' }, 
        { name: 'JavaScript', devicon: 'devicon-javascript-plain' }, 
        { name: 'HTML5', devicon: 'devicon-html5-plain' }, 
        { name: 'CSS3', devicon: 'devicon-css3-plain' }, 
        { name: 'Tailwind CSS', devicon: 'devicon-tailwindcss-original' }, 
        { name: 'Streamlit', emoji: '👑' }
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MySQL', devicon: 'devicon-mysql-plain' }, 
        { name: 'SQLite', devicon: 'devicon-sqlite-plain' }, 
        { name: 'MongoDB', devicon: 'devicon-mongodb-plain' }, 
        { name: 'Git', devicon: 'devicon-git-plain' }, 
        { name: 'Docker', devicon: 'devicon-docker-plain' }, 
        { name: 'Postman', devicon: 'devicon-postman-plain' }, 
        { name: 'Vercel', devicon: 'devicon-vercel-original' }
      ]
    }
  ];

  return (
    <section id="skills" className="section bg-secondary">
      <div className="container">
        <div className="section-header">
          <p className="section-subtitle">SKILLS</p>
          <h2 className="section-title">What I work <span>with</span></h2>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title.toUpperCase()}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="skill-tag">
                    {skill.customIcon === 'claude' ? (
                      <img src="https://icon.horse/icon/claude.ai" alt="Claude" style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', borderRadius: '4px' }} />
                    ) : skill.devicon ? (
                      <i className={`${skill.devicon} colored`} style={{ fontSize: '1.25rem', marginRight: '0.5rem' }}></i>
                    ) : (
                      <span style={{ fontSize: '1.25rem', marginRight: '0.5rem' }}>{skill.emoji}</span>
                    )}
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
