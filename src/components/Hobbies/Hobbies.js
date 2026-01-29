import React, { useState, useEffect } from 'react';
import './Hobbies.css';

function Hobbies() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    // List of hobby images - sorted by filename
    // Images should be in public/hobby/ folder
    const hobbyImages = [
      { 
        filename: 'picture3.jpg', 
        caption: 'Professional Development',
        description: 'Passionate about continuous learning and exploring cutting-edge technologies. I stay updated with industry trends and best practices to deliver innovative solutions.'
      },
      { 
        filename: 'picture2.jpg', 
        caption: 'Building & Creating',
        description: 'I enjoy building small toys because it lets me be creative and work with my hands. I like focusing on the details and turning small pieces into something fun and meaningful.'
      },
      { 
        filename: 'picture1.jpg', 
        caption: 'Connecting with Nature',
        description: 'Hiking is one of my favorite ways to connect with nature. Being outdoors helps me clear my mind, slow down, and appreciate the beauty around me, whether it’s a quiet trail or a scenic view.'
      },
    ];

    // Sort by filename to ensure consistent order
    const sortedImages = hobbyImages.sort((a, b) => 
      a.filename.localeCompare(b.filename)
    );

    setImages(sortedImages);
  }, []);

  return (
    <section className="hobbies">
      <div className="hobbies-container">
        <div className="hobbies-grid">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="hobby-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="hobby-image-wrapper">
                <img
                  src={`/hobby/${image.filename}`}
                  alt={image.caption}
                  className="hobby-image"
                  loading="lazy"
                />
              </div>
              <h3 className="hobby-title">{image.caption}</h3>
              <p className="hobby-description">{image.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hobbies;
