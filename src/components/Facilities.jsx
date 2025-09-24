import React from 'react'

const Facilities = () => {
  const facilities = [
    {
      id: 1,
      title: "Modern Laboratories",
      description: "Fully equipped Physics, Chemistry, and Biology labs with latest instruments and safety equipment for hands-on learning experience.",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["Digital Equipment", "Safety Protocols", "Individual Workstations"],
      stats: "3 Advanced Labs"
    },
    {
      id: 2,
      title: "Digital Library",
      description: "Extensive collection of books, journals, and digital resources with quiet study spaces and modern research facilities.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["10,000+ Books", "Digital Access", "Study Rooms"],
      stats: "10,000+ Resources"
    },
    {
      id: 3,
      title: "Computer Laboratory",
      description: "State-of-the-art computer lab with high-speed internet, latest software, and modern programming environments.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["50+ Computers", "High-Speed Internet", "Latest Software"],
      stats: "50+ Workstations"
    },
    {
      id: 4,
      title: "Sports Complex",
      description: "Multi-purpose sports facilities for cricket, basketball, volleyball, and indoor games promoting physical fitness and teamwork.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["Outdoor Grounds", "Indoor Courts", "Fitness Center"],
      stats: "5+ Sports Facilities"
    },
    {
      id: 5,
      title: "Safe Transportation",
      description: "Safe and reliable bus services covering major routes across Dharwad and nearby areas with trained drivers.",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["GPS Tracking", "Trained Drivers", "Multiple Routes"],
      stats: "15+ Routes"
    },
    {
      id: 6,
      title: "Hygienic Cafeteria",
      description: "Clean and hygienic cafeteria serving nutritious meals and snacks at affordable prices in a comfortable environment.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop&crop=center&q=90&auto=format",
      features: ["Nutritious Meals", "Hygienic Environment", "Affordable Rates"],
      stats: "300+ Capacity"
    }
  ]

  return (
    <section id="facilities" className="facilities">
      <div className="container">
        <div className="section-header">
          <h2>World-Class Facilities</h2>
          <p>Empowering Young Minds with Modern Infrastructure</p>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility) => (
            <div key={facility.id} className="facility-card">
              <div className="facility-image">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/f1f5f9/64748b?text=' + encodeURIComponent(facility.title)
                  }}
                />
                <div className="facility-stats">
                  {facility.stats}
                </div>
              </div>
              
              <div className="facility-content">
                <h3>{facility.title}</h3>
                <p className="facility-description">{facility.description}</p>
                
                <div className="facility-features">
                  {facility.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="facilities-highlight">
          <div className="highlight-content">
            <h3>Why Choose SVM Academy?</h3>
            <p>Our world-class facilities provide students with the perfect environment for academic excellence, personal growth, and holistic development. Every facility is designed with student success in mind.</p>
            <div className="highlight-stats">
              <div className="stat-item">
                <strong>95%</strong>
                <span>Success Rate</span>
              </div>
              <div className="stat-item">
                <strong>500+</strong>
                <span>Students</span>
              </div>
              <div className="stat-item">
                <strong>25+</strong>
                <span>Expert Faculty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Facilities