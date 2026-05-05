import React from "react";

const OurStorySection = () => {
  return (
    <div className="py-5 bg-light">
      <div className="container">
        <div className="row g-4 align-items-stretch">

          {/* LEFT: STORY CARD */}
          <div className="col-lg-8">
            <div
              className="h-100 p-4 p-md-5 shadow-sm"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                borderTop: "4px solid #22c55e",
              }}
            >
              {/* Tag */}
              <span
                className="badge mb-3"
                style={{
                  backgroundColor: "#dcfce7",
                  color: "#16a34a",
                  fontWeight: "500",
                }}
              >
                🌱 Our Origin
              </span>

              {/* Heading */}
              <h1
                className="fw-bold mb-4"
                style={{ color: "#0f172a" }}
              >
                From a Seed of Thought <br className="d-none d-md-block" />
                to a Forest of Action
              </h1>

              {/* Content */}
              <p style={{ color: "#475569", lineHeight: "1.7" }}>
                The journey of Earthmai Foundation began not in a boardroom, but
                on a dusty road in rural India. It was here that our founder,
                <span style={{ color: "#22c55e", fontWeight: "600" }}>
                  {" "}Yogesh Chaurasia
                </span>
                , witnessed a paradox that would change his life forever.
              </p>

              <p style={{ color: "#475569", lineHeight: "1.7" }}>
                While traveling through drought-prone villages, Yogesh saw
                children playing in plastic-filled wastelands, unaware that the
                very soil beneath them was dying. The realization hit him:
                protecting the environment wasn't just about trees; it was
                about the dignity and future of the people living with it.
              </p>

              <p style={{ color: "#475569", lineHeight: "1.7" }}>
                Driven by a desire to bridge the gap between environmental
                conservation and community welfare, Yogesh gathered a small
                group of volunteers. What started as a weekend clean-up drive
                has now blossomed into a registered movement committed to
                restoring our planet's lungs.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-lg-4 d-flex flex-column gap-4">

            {/* Founder Card */}
            <div
              className="text-center p-4 shadow-sm"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                borderBottom: "4px solid #f97316",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                alt="Founder"
                className="rounded-circle mb-3"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                }}
              />

              <h5 className="fw-bold mb-1">Yogesh Chaurasia</h5>
              <p className="mb-0" style={{ color: "#f97316" }}>
                Founder
              </p>
            </div>

            {/* Quote Card */}
            <div
              className="p-4 text-white shadow-sm"
              style={{
                backgroundColor: "#1e40af",
                borderRadius: "18px",
                minHeight: "220px",
              }}
            >
              <p
                className="fs-5"
                style={{ lineHeight: "1.6", fontStyle: "italic" }}
              >
                “We do not inherit the earth from our ancestors; we borrow it
                from our children. Our mission is to return it better than we
                found it.”
              </p>

              <p className="mt-4 mb-0" style={{ opacity: 0.9 }}>
                — The Earthmai Vision
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStorySection;
