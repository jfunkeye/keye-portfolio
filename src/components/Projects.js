import React from 'react';

const Projects = () => {
  const projects = [
    {
      icon: 'fas fa-laptop-code',
      title: 'AI Web Application',
      description: 'A responsive web app using machine learning for personalized recommendations and intelligent features.',
      tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
      github: 'https://github.com/yourusername/project1',
      demo: 'https://yourproject1-demo.netlify.app'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile AI Assistant',
      description: 'Cross-platform mobile app with computer vision and natural language processing capabilities.',
      tags: ['React Native', 'OpenCV', 'Firebase', 'NLP'],
      github: 'https://github.com/yourusername/project2',
      demo: 'https://yourproject2-demo.netlify.app'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Data Analytics Dashboard',
      description: 'Interactive dashboard for real-time data visualization and business intelligence insights.',
      tags: ['D3.js', 'Python', 'Flask', 'MongoDB'],
      github: 'https://github.com/yourusername/project3',
      demo: 'https://yourproject3-demo.netlify.app'
    },
    {
      icon: 'fas fa-robot',
      title: 'ML Model Deployment',
      description: 'End-to-end machine learning pipeline with model training, deployment, and monitoring.',
      tags: ['Python', 'Docker', 'AWS', 'Scikit-learn'],
      github: 'https://github.com/yourusername/project4',
      demo: 'https://yourproject4-demo.netlify.app'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Security Dashboard',
      description: 'Cybersecurity monitoring tool with real-time threat detection and vulnerability assessment.',
      tags: ['Node.js', 'React', 'Cybersecurity', 'API'],
      github: 'https://github.com/yourusername/project5',
      demo: 'https://yourproject5-demo.netlify.app'
    },
    {
      icon: 'fas fa-brain',
      title: 'Neural Network Visualizer',
      description: 'Interactive tool for visualizing and understanding deep learning model architectures.',
      tags: ['Python', 'TensorFlow', 'Three.js', 'WebGL'],
      github: 'https://github.com/yourusername/project6',
      demo: 'https://yourproject6-demo.netlify.app'
    }
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My <span>Projects</span></h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-img">
              <i className={project.icon}></i>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i> Code
                </a>
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-external-link-alt"></i> Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;