const EducationItem = ({ school, degree, duration, details, location }) => {
  return (
    <div className="education-item">
      <div className="item-header">
        <h3>{school}</h3>
        {duration && <span className="date">{duration}</span>}
      </div>
      {degree && <p className="degree">{degree}</p>}
      {details && <p className="details">{details}</p>}
      {location && <p className="details">{location}</p>}
    </div>
  );
};

export default EducationItem;
