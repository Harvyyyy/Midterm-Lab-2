import React from 'react';
import '../styles/Gallery.css';

import bchImage from '../assets/facilities/bch.jpg';
import comlabImage from '../assets/facilities/comlab.avif';
import ilovepncImage from '../assets/facilities/ilovepnc.jpg';
import nurseImage from '../assets/facilities/nurse.jpg';
import nursingBuildingImage from '../assets/facilities/nursing-building.jpg';
import pncMainImage from '../assets/facilities/pnc-main.jpg';

const facilityImages = [
  { src: pncMainImage, alt: 'PnC Main Building' },
  { src: nursingBuildingImage, alt: 'Nursing Building' },
  { src: bchImage, alt: 'BCH Building' },
  { src: comlabImage, alt: 'Computer Laboratory' },
  { src: ilovepncImage, alt: 'I Love PnC Sign' },
  { src: nurseImage, alt: 'Nursing Students' },
];

const Gallery = () => {
  return (
    <div className="container mt-5">
      <h2 className="page-header">PNC Facilities</h2>
      <div className="gallery-grid">
        {facilityImages.map((image, index) => (
          <div className="gallery-item" key={index}>
            <img 
              src={image.src} 
              alt={image.alt} 
              className="gallery-image" 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;