import React, { useEffect, useState } from "react";

import Cleaning from "../../Images/PastActivityImages/Cleaning.jpg"
import Road_Safety from "../../Images/PastActivityImages/Road_Safety.jpg"
import Tree_Plantation from "../../Images/PastActivityImages/Tree_Plantation.jpg"
import tree_plantation2 from "../../Images/PastActivityImages/tree_plantation2.jpg"
import Beach_Ceaning from "../../Images/PastActivityImages/Beach_Ceaning.jpg"
const activities = [
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Tree Plantation",
    desc: "Over 500 saplings were planted by local volunteers, restoring a critical green space in our city.",
    img: tree_plantation2,
  },
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Beach Cleaning",
    desc: "Educating local farmers on organic methods to increase yield while protecting the environment.",
    img: Beach_Ceaning,
  },
 
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Road Safety Awerness",
    desc: "Planting trees across urban areas to improve air quality and biodiversity.",
    img: Road_Safety,
  },
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Tree Plantation",
    desc: "Over 500 saplings were planted by local volunteers, restoring a critical green space in our city.",
    img: Tree_Plantation,
  },
    {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Road Cleaning",
    desc: "Educating local farmers on organic methods to increase yield while protecting the environment.",
    img: Cleaning,
  },
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Tree Plantation",
    desc: "Over 500 saplings were planted by local volunteers, restoring a critical green space in our city.",
    img: tree_plantation2,
  },
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Beach Cleaning",
    desc: "Educating local farmers on organic methods to increase yield while protecting the environment.",
    img: Beach_Ceaning,
  },
 
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Road Safety Awerness",
    desc: "Planting trees across urban areas to improve air quality and biodiversity.",
    img: Road_Safety,
  },
  {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Tree Plantation",
    desc: "Over 500 saplings were planted by local volunteers, restoring a critical green space in our city.",
    img: Tree_Plantation,
  },
    {
    type: "PAST EVENT",
    typeColor: "#4CAF50",
    title: "Road Cleaning",
    desc: "Educating local farmers on organic methods to increase yield while protecting the environment.",
    img: Cleaning,
  }
];

/* {
    type: "UPCOMING",
    typeColor: "#FF9800",
    title: "Coastal Cleanup Day",
    desc: "Join us this Saturday to help clean our beautiful beaches and protect marine life. Sign up now!",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },*/

const VISIBLE = 4;

const OurActivities = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) =>
        prev < activities.length - 1 ? prev + 1 : 0
      );
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-5">
      <div className="container">
        <h2
          className="text-center fw-bold mb-5"
          style={{ color: "#0D47A1", fontSize: "40px" }}
        >
          Our Activities
        </h2>

        <div className="position-relative overflow-hidden">
          <div
            className="d-flex"
            style={{
              transform: `translateX(-${index * 25}%)`,
              transition: "transform 0.6s ease",
            }}
          >
            {activities.map((item, i) => (
              <div
                key={i}
                className="px-3 flex-shrink-0 col-12 col-md-6 col-lg-3"
              >
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <img
                    src={item.img}
                    className="card-img-top rounded-top-4"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt={item.title}
                  />

                  <div className="card-body">
                    <small
                      className="fw-bold"
                      style={{ color: item.typeColor }}
                    >
                      {item.type}
                    </small>

                    <h5 className="fw-bold mt-2">{item.title}</h5>

                    <p className="text-muted">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls
          <button
            className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
            onClick={() => index > 0 && setIndex(index - 1)}
          >
            ‹
          </button>

          <button
            className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
            onClick={() =>
              index < activities.length - 1 && setIndex(index + 1)
            }
          >
            ›
          </button> */}
        </div>
      </div>
    </div>
  );
};


export default OurActivities;
