import React from "react";

const MissionVision = () => {
  return (
    <div className="py-5" style={{ backgroundColor: "#ffffff" }}>
      <div className="container">

        {/* Heading */}
        <h2
          className="text-center fw-bold mb-3"
          style={{ color: "#4CAF50", fontSize: "42px" }}
        >
          Our Mission and Vision
        </h2>

        <p
          className="text-center mx-auto mb-5"
          style={{
            maxWidth: "700px",
            color: "#444",
            fontSize: "18px",
            lineHeight: "1.7",
          }}
        >
          To nurture a world where compassion blossoms like a lotus — where communities thrive, nature heals, women walk with dignity, and every child grows with opportunity.
        </p>

        {/* Cards */}
        <div className="row g-4">

          {/* Mission Card */}
          <div className="col-md-6">
            <div
              className="card h-100 border-0 shadow-sm text-center p-4"
              style={{ backgroundColor: "#FDF4DE", borderRadius: "14px" }}
            >
              <div
                className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  backgroundColor: "#FFE8B3",
                  fontSize: "30px",
                }}
              >
                🚀
              </div>

              <h4 className="fw-bold mb-3" style={{ color: "#0D47A1" }}>
                Our Mission
              </h4>

              <p style={{ color: "#555", fontSize: "16px", lineHeight: "1.6" }}>
                To implement grassroots projects that promote environmental
                conservation, provide education, and support sustainable
                livelihoods for underprivileged communities.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="col-md-6">
            <div
              className="card h-100 border-0 shadow-sm text-center p-4"
              style={{ backgroundColor: "#FDF4DE", borderRadius: "14px" }}
            >
              <div
                className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  backgroundColor: "#DFF2D8",
                  fontSize: "30px",
                }}
              >
                👁️
              </div>

              <h4 className="fw-bold mb-3" style={{ color: "#0D47A1" }}>
                Our Vision
              </h4>

              <p style={{ color: "#555", fontSize: "16px", lineHeight: "1.6" }}>
                We envision a future where every individual is an active steward
                of the Earth, contributing to a global community that is
                ecologically conscious and socially equitable.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MissionVision;
