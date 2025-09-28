import React, { useState } from "react";

const TimelessElegance = () => {
  const [availability, setAvailability] = useState({
    inStock: true,
    outOfStock: false,
  });
  const [priceRange, setPriceRange] = useState({ from: "", to: "" });
  const [sortBy, setSortBy] = useState("A-Z");

  const resetAvailability = () => {
    setAvailability({ inStock: true, outOfStock: false });
  };

  const resetPrice = () => {
    setPriceRange({ from: "", to: "" });
  };
  const newArrivals = [
    {
      url: "/vastraniImages/Timeless Elegance/pexels-manishjangid-28943579.jpg",
      name: "Scarlet Elegance Saree",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-vikashkr50-27118150.jpg",
      name: "Festive Orange Lehenga",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-vikashkr50-27118152.jpg",
      name: "Golden Silk Saree Radiance",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-vatsalmandavia-15026770.jpg",
      name: "Golden Traditional Saree",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-sunshinefilm5-28144267.jpg",
      name: "Vintage White Saree Grace",
      price: 25000,
    },

    {
      url: "/vastraniImages/Timeless Elegance/pexels-anilsharma65-12851943.jpg",
      name: "Classic Yellow Saree",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-daredevil-27139278.jpg",
      name: "Royal Blue Floral Drape",
      price: 25000,
    },

    {
      url: "/vastraniImages/Timeless Elegance/pexels-darkmodecinema-19567883.jpg",
      name: "Ivory White Saree Elegance",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-filmby-cframeez-553076352-29192729.jpg",
      name: "Golden Bridal Lehenga",
      price: 25000,
    },

    {
      url: "/vastraniImages/Timeless Elegance/pexels-rdne-7686285.jpg",
      name: "Golden Glow Ethnic Look",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-rdne-7686311.jpg",
      name: "Orange Festive Saree Style",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/pexels-samarth-1193941.jpg",
      name: "Powder Blue Regal Attire",
      price: 25000,
    },

    {
      url: "/vastraniImages/Timeless Elegance/pexels-thrissurkaranphotography-18536019.jpg",
      name: "Classic White Simplicity",
      price: 25000,
    },
    {
      url: "/vastraniImages/Timeless Elegance/ai-generated-9215668_1280.jpg",
      name: "Majestic Bridal Red Gown",
      price: 25000,
    },
  ];
  return (
    <>
      <div className="container my-5">
        <h2 className="textStyle-1 mb-4">TIMELESS ELEGANCE</h2>

        <div className="row gy-3 align-items-center">
          {/* Filter Section */}
          <div className="col-12 col-md-6 d-flex flex-wrap gap-4 align-items-center">
            <p className="m-0 fw-bold">Filter:</p>

            {/* Availability Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-light dropdown-toggle"
                type="button"
                id="availabilityDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Availability
              </button>
              <ul
                className="dropdown-menu"
                aria-labelledby="availabilityDropdown"
              >
                <li className="dropdown-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={availability.inStock}
                      onChange={(e) =>
                        setAvailability({
                          ...availability,
                          inStock: e.target.checked,
                        })
                      }
                    />{" "}
                    In Stock (26)
                  </label>
                </li>
                <li className="dropdown-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={availability.outOfStock}
                      onChange={(e) =>
                        setAvailability({
                          ...availability,
                          outOfStock: e.target.checked,
                        })
                      }
                    />{" "}
                    Out of Stock (0)
                  </label>
                </li>
                <li>
                  <button
                    className="btn btn-sm btn-outline-secondary mt-2 ms-3"
                    onClick={resetAvailability}
                  >
                    Reset
                  </button>
                </li>
              </ul>
            </div>

            {/* Price Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-light dropdown-toggle"
                type="button"
                id="priceDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Price
              </button>
              <div
                className="dropdown-menu p-3"
                aria-labelledby="priceDropdown"
              >
                <div className="mb-2">
                  <label className="form-label">From ₹</label>
                  <input
                    type="number"
                    className="form-control"
                    value={priceRange.from}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, from: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="form-label">To ₹ </label>
                  <input
                    type="number"
                    className="form-control"
                    value={priceRange.to}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, to: e.target.value })
                    }
                  />
                </div>
                <button
                  className="btn btn-sm btn-outline-secondary mt-2 "
                  onClick={resetPrice}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Sort By Section */}
          <div className="col-12 col-md-6 d-flex flex-wrap gap-4 align-items-center justify-content-md-end">
            <p className="m-0 fw-bold">Sort By:</p>

            {/* Sort By Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-light dropdown-toggle"
                type="button"
                id="sortByDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {sortBy}
              </button>
              <ul className="dropdown-menu" aria-labelledby="sortByDropdown">
                <li className="dropdown-item" onClick={() => setSortBy("A-Z")}>
                  A - Z
                </li>
                <li className="dropdown-item" onClick={() => setSortBy("Z-A")}>
                  Z - A
                </li>
                <li
                  className="dropdown-item"
                  onClick={() => setSortBy("New to Old")}
                >
                  New to Old
                </li>
                <li
                  className="dropdown-item"
                  onClick={() => setSortBy("Old to New")}
                >
                  Old to New
                </li>
                <li
                  className="dropdown-item"
                  onClick={() => setSortBy("Price Low to High")}
                >
                  Price Low to High
                </li>
                <li
                  className="dropdown-item"
                  onClick={() => setSortBy("Price High to Low")}
                >
                  Price High to Low
                </li>
              </ul>
            </div>

            <p className="m-0">{newArrivals.length} Products</p>
          </div>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap mt-3">
          {newArrivals.map((set, index) => (
            <div className="bsCard my-3  bsCard-hover-container" key={index}>
              <div className="imgContainer img-hover-container">
                <img className="trendImg img-hover" src={set.url} alt={index} />
                <div className="img-hover-overlay">Shop this Look</div>
              </div>
              <h5 className="mt-2 fs-6 handlee-regular text-hover-underline">
                {set.name}
              </h5>
              <p className="mb-1 fs-6 handlee-regular text-hover-underline">
                Rs. {set.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TimelessElegance;
