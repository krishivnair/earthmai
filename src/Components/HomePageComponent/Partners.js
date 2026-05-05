import React from 'react'


const partners = [
  { name: "Partner 1", bg: "#2f2f2f", color: "#ffffff" },
  { name: "Partner 2", bg: "#5a5a5a", color: "#ffffff" },
  { name: "Partner 3", bg: "#f5f5f5", color: "#777777" },
  { name: "Partner 4", bg: "#3a3a3a", color: "#ffffff" },
  { name: "Partner 5", bg: "#fafafa", color: "#888888" },
];

const PartnersSection = () => {
  return (
    <div className="py-5">
      <div className="container">

        {/* Heading */}
        <h2
          className="text-center fw-bold mb-3"
          style={{ color: "#0D47A1", fontSize: "42px" }}
        >
          Our Valued Partners
        </h2>

        <p
          className="text-center mx-auto mb-5"
          style={{
            maxWidth: "650px",
            color: "#555",
            fontSize: "18px",
            lineHeight: "1.6",
          }}
        >
          We are grateful for the support of organizations that share our vision
          and help make our work possible.
        </p>

        {/* Partner Cards */}
        <div className="row g-4 justify-content-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="col-6 col-md-4 col-lg-2 d-flex justify-content-center"
            >
              <div
                className="d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "180px",
                  height: "180px",
                  backgroundColor: partner.bg,
                  color: partner.color,
                  borderRadius: "8px",
                  fontSize: "22px",
                }}
              >
                {partner.name}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PartnersSection;
