import React, { createContext, useState } from "react";

// Create the context
export const LikeDataContext = createContext();

// Create the provider
const LikeDataProvider = ({ children }) => {
  const [likeData, setLikeData] = useState([]);
  const [trending, setTrending] = useState([
    {
      img: "/vastraniImages/Maple/pexels-dhanno-28851458.jpg",
      title: "Maple",
      price: "58,500",
      add: "/Maple",
      like: false,
    },
    {
      img: "/vastraniImages/trending/pexels-manishjangid-28943544.jpg",
      title: "Radha",
      price: "32,500",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/trending/pexels-picturebymv-27212189.jpg",
      title: "Nellie",
      price: "20,000",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/trending/pexels-theamritdev-297604-23383705.jpg",
      title: "Melody",
      price: "5,500",
      Add: "#",
      like: false,
    },
  ]);

  const [homeArrival, setHomeArrival] = useState([
    {
      img: "/vastraniImages/new arrivals/pexels-dhanno-18862631.jpg",
      title: "White Bloom",
      price: "20,000",
      like: false,
    },
    {
      img: "/vastraniImages/new arrivals/pexels-dhanno-18976989.jpg",
      title: "Teal Elegance",
      price: "23,780",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/new arrivals/pexels-dhanno-20420559.jpg",
      title: "Rust Charm",
      price: "24,999",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/new arrivals/pexels-dhanno-20527761.jpg",
      title: "Floral Grace",
      price: "25,999",
      Add: "#",
      like: false,
    },
  ]);
  const [urbanChic, seturbanChic] = useState([
    {
      img: "/vastraniImages/Urban Chic/pexels-anilsharma65-10464696.jpg",
      title: "Neon Street Chic",
      price: "20,000",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/Urban Chic/pexels-dhanno-29504058.jpg",
      title: "Casual Oversized Comfort",
      price: "20,000",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/Urban Chic/pexels-dhanno-18885571.jpg",
      title: "Sporty Neon Tracksuit",
      price: "20,000",
      Add: "#",
      like: false,
    },
    {
      img: "/vastraniImages/Urban Chic/pexels-dhanno-21837384.jpg",
      title: "Burgundy Elegance",
      price: "20,000",
      Add: "#",
      like: false,
    },
  ]);

  return (
    <LikeDataContext.Provider
      value={{
        likeData,
        setLikeData,
        trending,
        setTrending,
        homeArrival,
        setHomeArrival,
        urbanChic,
        seturbanChic,
      }}
    >
      {children}
    </LikeDataContext.Provider>
  );
};

export default LikeDataProvider;
