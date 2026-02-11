import { useState } from 'react';
import '../styles/ProjectCard.css';

const ProjectCard = ({ title, tech, shortDescription, fullDescription, images }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="project-card" onClick={() => setIsOpen(true)}>
        <div className="project-card-header">
          <h3>{title}</h3>
          <span className="tech">{tech.join(' · ')}</span>
        </div>
        <p className="short-description">{shortDescription}</p>
        <div className="click-hint">Click to learn more</div>
      </div>

      {isOpen && (
        <div className="project-modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsOpen(false)}>✕</button>
            
            <div className="modal-content">
              <h2>{title}</h2>
              <span className="modal-tech">{tech.join(' · ')}</span>

              {images && images.length > 0 && (
                <div className="project-media">
                  {images.map((image, idx) => (
                    <div key={idx} className="media-item">
                      {image.type === 'image' ? (
                        <img src={image.src} alt={`${title} preview ${idx + 1}`} />
                      ) : (
                        <video controls>
                          <source src={image.src} type={image.mimeType || 'video/mp4'} />
                          Your browser does not support the video tag.
                        </video>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="full-description">
                {fullDescription}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
