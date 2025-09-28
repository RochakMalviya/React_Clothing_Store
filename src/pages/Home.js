import React, { useContext, useState } from "react";
import CarousalHome from "../components/CarouselHome";
import TrendingSection from "../components/TrendingSection";
import { Link } from "react-router-dom";

import { LikeDataContext } from "../Data/LikeDataContext"; // Import context

const Home = () => {
  const { homeArrival, setHomeArrival } = useContext(LikeDataContext);
  const { likeData, setLikeData } = useContext(LikeDataContext);
  const { urbanChic, seturbanChic } = useContext(LikeDataContext);

  const images = [
    {
      img: "/vastraniImages/trending/pexels-anubhaw-anand-3765976.jpg",
      title: "Urban Chic",
      add: "/collections/UrbanChic",
    },
    {
      img: "/vastraniImages/trending/pexels-manishjangid-28943579.jpg",
      title: "Timeless Elegance",
      add: "/collections/TimelessElegance",
    },
    {
      img: "/vastraniImages/trending/pexels-skgphotography-9794392.jpg",
      title: "Regal Bridal Dreams",
      add: "/collections/BridalDreams",
    },
    {
      img: "/vastraniImages/trending/woman-7633843_1280.jpg",
      title: "Graceful Heritage",
      add: "/collections/GracefulHeritage",
    },
  ];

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
    <>
      <CarousalHome />
      <br />
      <br />
      <TrendingSection />

      <div className="container-lg">
        <h2 className="textStyle-1 fw-bold fs-2 ms-2">Our Collections</h2>
        <br />
        <div className="d-flex flex-wrap justify-content-center gap-5  ">
          {images.map((item, index) => (
            <Link
              to={item.add}
              key={index}
              className="text-decoration-none text-dark unique-hover-component"
            >
              <div className="onlyImg d-flex flex-column justify-content-between">
                <div className="unique-headingTxt-animation d-flex align-items-center justify-content-center">
                  <p className="unique-textStyle textStyle-1 fs-4 m-0">
                    {item.title}
                  </p>
                </div>

                <div className="unique-img-hover-container">
                  <img
                    key={index}
                    className="trendImg unique-img-hover"
                    src={item.img}
                    alt={index}
                  />
                  <div className="unique-img-hover-overlay">Explore More</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <br />
        <br />
        {/* <div className="d-flex justify-content-center">
          <Link to={"/OurCollections"}>
            <button type="button " className="btn btn-outline-dark">
              View all
            </button>
          </Link>
        </div> */}
      </div>
      <br />
      <br />
      <div className="container-fluid position-relative vh-100 overflow-hidden p-0">
        <video
          src="\vastraniVideo\12142544_1920_1080_50fps.mp4"
          className="w-100 h-100 position-absolute top-0 start-0"
          type="video/mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{ objectFit: "cover", minWidth: "100%", minHeight: "100%" }}
        ></video>
      </div>

      <br />
      <br />
      <div className="container-lg">
        <h2 className="textStyle-1 fw-bold fs-2 ms-2">New Arrivals</h2>
        <br />
        <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
          {homeArrival.map((item, index) => (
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
                  <Link
                    to={item.add}
                    className="text-decoration-none text-black"
                  >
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
        <br />
        <div className="d-flex justify-content-center">
          <Link to={"/NewArrivals"}>
            <button type="button " className="btn btn-outline-dark">
              View all
            </button>
          </Link>
        </div>
      </div>
      <br />

      <br />
      <div className="container-lg">
        <h2 className="textStyle-1 fw-bold fs-2 ms-2">Urban Chic</h2>
        <br />
        <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
          {urbanChic.map((item, index) => (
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
                  <Link
                    to={item.add}
                    className="text-decoration-none text-black"
                  >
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
        <br />
        <div className="d-flex justify-content-center">
          <Link to={"/collections/UrbanChic"}>
            <button type="button " className="btn btn-outline-dark">
              View all
            </button>{" "}
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
