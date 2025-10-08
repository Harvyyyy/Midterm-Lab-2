import React from 'react';
import '../styles/About.css';

import matiraImage from '../assets/images/matira.jpg';
import osiasImage from '../assets/images/osias.jpg';
import panganibanImage from '../assets/images/panganiban.jpg';
import parunganImage from '../assets/images/parungan.jpg';
import penaflorImage from '../assets/images/penaflor.jpg';
import pitogoImage from '../assets/images/pitogo.jpg';
import pocisionImage from '../assets/images/pocision.jpg';

const members = [
  { name: 'Matira', img: matiraImage },
  { name: 'Osias', img: osiasImage },
  { name: 'Panganiban', img: panganibanImage },
  { name: 'Parungan', img: parunganImage },
  { name: 'Penaflor', img: penaflorImage },
  { name: 'Pitogo', img: pitogoImage },
  { name: 'Pocision', img: pocisionImage },
];

const About = () => {
  return (
    <div className="container mt-5">
      <h2 className="page-header">Our Team</h2>
      <div className="team-grid">
        {members.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.img} className="team-image" alt={member.name} />
            <h5 className="team-name">{member.name}</h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;