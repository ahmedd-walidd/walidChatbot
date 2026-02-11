const SkillCategory = ({ category, skills }) => {
  return (
    <div className="skill-category">
      <h4>{category}</h4>
      <div className="skill-tags">
        {skills.map((skill, idx) => (
          <span key={idx} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillCategory;
