import React from 'react'

function Map() {
  return (
    <div className='py-5' style={{ backgroundColor: "#FFFFFF" }}>
      <h2
          className="text-center fw-bold mb-3"
          style={{ color: "#0D47A1", fontSize: "42px" }}
        >
          Our Impact Across Regions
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
        Visualizing the reach of our projects and the communities we've had the privilege to work with.
        </p>
        <div className='d-flex justify-content-center align-items-center'>
        <iframe src="https://www.google.com/maps/d/embed?mid=1TTuNaUw0Ntv6ENsuElply_84ay6AZ6A&ehbc=2E312F" width="640" height="480"></iframe>
        </div>

    </div>
  )
}

export default Map
