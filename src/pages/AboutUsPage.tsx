// src/pages/AboutUsPage.tsx
import React from 'react';

const AboutUsPage: React.FC = () => {
  return (
    <div className="page-content about-us-page" style={{ maxWidth: '800px', margin: 'auto', padding: '20px' }}>
      <h2>💡 About Liklik Price </h2>
      
      <p>
        Established in 2025, Liklik Price was founded on the principle of making high-quality technology accessible and affordable to everyone. Our name, derived from the phrase meaning "Good Price," reflects our core commitment to value.
      </p>

      <h3>Our Mission</h3>
      <p>
        To source and deliver the latest technological innovations with transparency and competitive pricing, ensuring customer satisfaction with every transaction.
      </p>

      <h3>Our Team</h3>
      <p>
        We are a small, passionate team of tech enthusiasts dedicated to testing and curating a selection of products that meet our strict standards for performance and reliability.
      </p>
    </div>
  );
};

export default AboutUsPage;