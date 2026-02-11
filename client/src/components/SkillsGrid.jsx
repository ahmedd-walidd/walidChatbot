import SkillCategory from './SkillCategory';

const SkillsGrid = ({ skillCategories }) => {
  return (
    <div className="skills-grid">
      {skillCategories.map((category, idx) => (
        <SkillCategory 
          key={idx} 
          category={category.name} 
          skills={category.skills} 
        />
      ))}
    </div>
  );
};

export default SkillsGrid;
