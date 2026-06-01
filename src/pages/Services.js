import React from 'react';
import '../styles/Services.css'; 

const Services = () => {
  const serviceCards = [
    {
      title: "Web Development",
      desc: "Learn modern full-stack web development. Master frontend technologies like ReactJS and Tailwind CSS alongside solid backend fundamentals.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Mobile App Development",
      desc: "Build high-performance, cross-platform mobile applications for Android and iOS devices using fast modern frameworks like Flutter.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Cybersecurity & Networking",
      desc: "Understand critical security frameworks, network architectures, and routing protocols to defend digital infrastructure against active threats.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div className="services-container">
      <h2 className="services-title">Our Services & Tutorials</h2>
      <p className="services-subtitle">Explore our specialized categories designed to take your skills to the next level.</p>
      
      <div className="services-grid">
        {serviceCards.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.image} alt={service.title} className="card-image" />
            <div className="card-body">
              <h3 className="card-title">{service.title}</h3>
              <p className="card-desc">{service.desc}</p>
              <button className="card-btn">Explore Modules</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;