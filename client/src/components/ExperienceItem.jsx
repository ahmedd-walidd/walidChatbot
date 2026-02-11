const ExperienceItem = ({ title, company, duration, location, details }) => {
  return (
    <div className="experience-item">
      <div className="item-header">
        <h3>{title}</h3>
        <span className="date">{duration}</span>
      </div>
      {company && <p className="company">{company}{location && ` · ${location}`}</p>}
      {details && Array.isArray(details) && (
        <ul className="details-list">
          {details.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExperienceItem;
