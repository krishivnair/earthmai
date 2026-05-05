import React, { useState, useEffect } from "react";
import Cleaning from "../../Images/PastActivityImages/Cleaning.jpg"
import Road_Safety from "../../Images/PastActivityImages/Road_Safety.jpg"
import Tree_Plantation from "../../Images/PastActivityImages/Tree_Plantation.jpg"
import tree_plantation2 from "../../Images/PastActivityImages/tree_plantation2.jpg"
import Beach_Ceaning from "../../Images/PastActivityImages/Beach_Ceaning.jpg"

const images = [
  Beach_Ceaning,
  Cleaning,
  Road_Safety,
  Tree_Plantation,
  tree_plantation2,
  Beach_Ceaning,
  Cleaning,
  Road_Safety,
  Tree_Plantation,
  tree_plantation2,
 
];

// const images = [
//   Cleaning,
//   "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//   "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
//   "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
//   "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
//   "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
// ];

const ImageCarousel = () => {
  const [index, setIndex] = useState(0);

  // 🔁 Auto Scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev < images.length - 4 ? prev + 1 : 0
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const next = () => {
    if (index < images.length - 4) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div className="container py-5">
        <p className="text-center" style={{fontFamily: "Poppins",fontSize:"40px",color:"#0D47A1"}}>Cultivating Harmony & Growth</p>
        <p className="mx-auto text-center" style={{color:"#0D47A1",fontSize:"12px",width:"40%"}}>To nurture a world where compassion blossoms like a lotus — where communities thrive, nature heals, women walk with dignity, and every child grows with opportunity.</p>
      <div className="position-relative overflow-hidden">

        {/* Carousel Track */}
        <div
          className="d-flex"
          style={{
            transform: `translateX(-${index * 25}%)`,
            transition: "transform 0.6s ease",
          }}
        >
          {images.map((img, i) => (
            <div className="col-3 px-2" key={i}>
              <img
                src={img}
                alt="carousel"
                className="img-fluid rounded shadow"
                style={imgStyle}
              />
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
          onClick={prev}
        >
          ‹
        </button>

        <button
          className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
          onClick={next}
        >
          ›
        </button>

      </div>
    </div>
  );
};

const imgStyle = {
  height: "350px",
  objectFit: "cover",
  width: "100%",
};

export default ImageCarousel;
