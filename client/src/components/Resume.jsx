import { useState } from 'react';
import '../styles/Resume.css';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';
import EducationItem from './EducationItem';
import ExperienceItem from './ExperienceItem';
import SkillsGrid from './SkillsGrid';

const Resume = () => {
  const [expandedSections, setExpandedSections] = useState({
    education: false,
    experience: false,
    projects: false,
    skills: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const skillCategories = [
    {
      name: 'Languages',
      skills: ['English', 'Arabic', 'German']
    },
    {
      name: 'Programming',
      skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'SQL']
    },
    {
      name: 'Frontend',
      skills: ['React', 'React Native', 'HTML/CSS']
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'Supabase', 'MongoDB']
    }
  ];

  return (
    <div className="resume-container">
      <div className="resume-header">
        <h1>Ahmed Walid</h1>
        <p className="title">Computer Engineering Student</p>
        <div className="contact-info">
          <span>📧 ahmedwalid3622@gmail.com</span>
          <span>📞 01033093510</span>
          <span>📍 Cairo, Egypt</span>
        </div>
      </div>

      <div className="resume-content">
        {/* Education Section */}
        <section className="resume-section">
          <SectionHeader 
            title="Education" 
            isExpanded={expandedSections.education}
            onToggle={() => toggleSection('education')}
          />
          {expandedSections.education && (
            <div className="section-content">
              <EducationItem
                school="German University in Cairo"
                degree="Computer Science & Engineering"
                duration="2022 – Present"
                location="Cairo, Egypt"
              />
              <EducationItem
                school="Egyptian Language School"
                details="Achieved Highest Honors (3.92 GPA) · Cairo, Egypt"
              />
            </div>
          )}
        </section>

        {/* Experience Section */}
        <section className="resume-section">
          <SectionHeader 
            title="Professional Experience" 
            isExpanded={expandedSections.experience}
            onToggle={() => toggleSection('experience')}
          />
          {expandedSections.experience && (
            <div className="section-content">
              <ExperienceItem
                title="React Native Developer Intern"
                company="Hiryo"
                duration="06/2025 – 09/2025"
                location="Cairo, Egypt"
                details={[
                  'Completed three-month internship on mobile app development using React Native and JavaScript',
                  'Built UI components, connected to backend APIs, contributed to debugging and feature implementation',
                  'Collaborated in 10-member Agile team using GitHub and ClickUp for version control and project management',
                  'Integrated app with Supabase backend for data storage, authentication, and real-time updates'
                ]}
              />
            </div>
          )}
        </section>

        {/* Projects Section */}
        <section className="resume-section">
          <SectionHeader 
            title="Projects" 
            isExpanded={expandedSections.projects}
            onToggle={() => toggleSection('projects')}
          />
          {expandedSections.projects && (
            <div className="section-content">
              <ProjectCard 
                title="ExpenseTracker"
                tech={['React Native', 'TypeScript', 'Supabase']}
                shortDescription="Cross-platform mobile expense tracker with multi-currency support."
                fullDescription="Built a feature-rich cross-platform mobile expense tracker using React Native and TypeScript. Implemented custom tab navigation, swipeable items for quick actions, and advanced sorting/filtering capabilities. Integrated React Query for optimized data fetching with caching and optimistic updates. Used Supabase backend for secure data storage and authentication."
              />

              <ProjectCard 
                title="NextWave - University Management Platform"
                tech={['Next.js', 'TypeScript', 'MongoDB']}
                shortDescription="Multi-role platform for university event and facility management."
                fullDescription="Architected and built a comprehensive full-stack platform for managing university events and facilities. Implemented a vendor booth application system with an interactive map-based location selection interface. Designed RESTful API endpoints with TypeScript type safety and MongoDB schemas for robust data management. Features role-based access control for different user types (students, vendors, admins)."
              />

              <ProjectCard 
                title="Telecom Database System"
                tech={['ASP.NET', 'SQL']}
                shortDescription="Full-stack application for viewing transaction histories and account balances."
                fullDescription="Developed a secure full-stack web application using ASP.NET and SQL Server for telecom account management. Implemented role-based access control with separate interfaces for admin and user roles. Features include transaction history viewing, real-time account balance updates, and comprehensive account management capabilities. Designed with scalability and security as core principles."
              />

              <ProjectCard 
                title="Album and Song Viewer"
                tech={['HTML', 'CSS', 'JavaScript']}
                shortDescription="Full-stack website for discovering new albums and songs from Spotify."
                fullDescription="Built a full-stack web application that leverages the Spotify API to display newly released albums and songs. Implemented dynamic search and filtering functionality with a clean, responsive user interface. Features include real-time data fetching from Spotify's servers, detailed album/artist information, and direct links to listen on Spotify."
              />

              <ProjectCard 
                title="Tower Defense Game"
                tech={['Java', 'JavaFX']}
                shortDescription="Team-developed Attack on Titan themed tower defense game."
                fullDescription="Collaborated with team members to design and develop an engaging tower defense game with an Attack on Titan theme using Java and JavaFX. Implemented game mechanics including unit placement, wave-based enemy spawning, and tower upgrades. Contributed to UI design, game logic, and performance optimization. Practiced version control and collaborative development through GitHub."
              />
            </div>
          )}
        </section>

        {/* Skills Section */}
        <section className="resume-section">
          <SectionHeader 
            title="Skills & Languages" 
            isExpanded={expandedSections.skills}
            onToggle={() => toggleSection('skills')}
          />
          {expandedSections.skills && (
            <div className="section-content">
              <SkillsGrid skillCategories={skillCategories} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Resume;
