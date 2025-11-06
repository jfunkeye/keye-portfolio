import React from 'react';

const Skills = () => {
  const skills = [
    {
      icon: 'fas fa-code',
      title: 'Web Development',
      description: 'Full-stack web development with modern frameworks and technologies. Creating responsive, user-friendly web applications.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile Development',
      description: 'Cross-platform mobile app development for iOS and Android using React Native and Flutter.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Cybersecurity',
      description: 'Basic knowledge of security principles, vulnerability assessment, and secure coding practices.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Data Science',
      description: 'Data analysis, visualization, and interpretation using Python, R, and specialized libraries.'
    },
    {
      icon: 'fas fa-brain',
      title: 'AI Development',
      description: 'Designing and implementing artificial intelligence solutions for various applications.'
    },
    {
      icon: 'fas fa-robot',
      title: 'Machine Learning',
      description: 'Building predictive models and algorithms using supervised and unsupervised learning techniques.'
    },
    {
      icon: 'fas fa-network-wired',
      title: 'Deep Learning',
      description: 'Developing neural networks for complex pattern recognition and data analysis tasks.'
    },
    {
      icon: 'fas fa-eye',
      title: 'Computer Vision',
      description: 'Implementing image processing and analysis algorithms for object detection and recognition.'
    },
    {
      icon: 'fas fa-magic',
      title: 'Generative AI',
      description: 'Creating AI models that generate new content, including text, images, and multimedia.'
    }
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My <span>Skills</span></h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <i className={skill.icon}></i>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;