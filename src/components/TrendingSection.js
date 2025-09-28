import React, { useContext, useState } from "react";

import { Link } from "react-router-dom";
import { LikeDataContext } from "../Data/LikeDataContext"; // Import context

const TrendingSection = () => {
  const { likeData, setLikeData } = useContext(LikeDataContext); // Use context
  const { trending, setTrending } = useContext(LikeDataContext); // Use context

  const handleLike = (item) => {
    // Check if the item is already liked
    const alreadyLiked = likeData.some(
      (likedItem) => likedItem.img === item.img
    );
    if (!alreadyLiked) {
      setLikeData([...likeData, item]); // Add item to likeData

      item.like = true;
    } else {
      console.log("Item already liked!");
      item.like = false;
    }
  };

  return (
    <div className="container-lg d-flex justify-content-center align-items-center flex-column gap-4 my-5">
      <h2 className="textStyle-1 fw-bold">Best Sellers</h2>
      <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
        {trending.map((item, index) => (
          <div className="bsCard my-3 bsCard-hover-container" key={index}>
            <div className="imgContainer img-hover-container">
              <Link to={item.add} className="text-decoration-none text-black">
                <img
                  className="trendImg img-hover"
                  src={item.img}
                  alt={item.img}
                />
                <div className="img-hover-overlay">Shop this Look</div>
              </Link>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <Link to={item.add} className="text-decoration-none text-black">
                  <h5 className="mt-2 fs-6 handlee-regular text-hover-underline">
                    {item.title}
                  </h5>
                  <p className="mb-1 fs-6 handlee-regular text-hover-underline">
                    Rs. {item.price}
                  </p>
                </Link>
              </div>
              <div className="me-2">
                <button
                  type="button"
                  className="border-0 bg-transparent"
                  onClick={() => handleLike(item)} // Like functionality
                >
                  {item.like ? (
                    <i className="fa-solid fa-heart fs-4"></i>
                  ) : (
                    <i className="fa-regular fa-heart fs-4"></i>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Link to={"/BestSeller"}>
        <button type="button" className="btn btn-outline-dark">
          View all
        </button>
      </Link>
    </div>
  );
};

export default TrendingSection;
