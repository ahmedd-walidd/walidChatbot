const SectionHeader = ({ title, isExpanded, onToggle }) => {
  return (
    <div className="section-header" onClick={onToggle}>
      <h2>{title}</h2>
      <span className="toggle-icon">{isExpanded ? '−' : '+'}</span>
    </div>
  );
};

export default SectionHeader;
