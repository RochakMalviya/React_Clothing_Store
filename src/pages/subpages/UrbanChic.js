import React, { useState } from "react";

const UrbanChic = () => {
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
      url: "/vastraniImages/Urban Chic/pexels-cottonbro-9316303.jpg",
      name: "Urban Nightlife Attire",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-dhanno-18885571.jpg",
      name: "Neon Athleisure Set",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-dhanno-21837384.jpg",
      name: "Burgundy Power Suit",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-suman-karmakar-2882002-29707164.jpg",
      name: "Emerald Green Gown",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-darina-belonogova-7208718.jpg",
      name: "Modern White Top & Skirt",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-lazarus-ziridis-351891426-29775719.jpg",
      name: "Denim Crop & Joggers",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-rajeshverma-7916098.jpg",
      name: "Casual Blue Overalls",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-sraavankumar-5181707.jpg",
      name: "Classy Black & White Outfit",
      price: 15000,
    },

    {
      url: "/vastraniImages/Urban Chic/pexels-anilsharma65-10464696.jpg",
      name: "Neon Glow Streetwear",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-anilsharma65-10464697.jpg",
      name: "Elegant White Mini Dress",
      price: 15000,
    },

    {
      url: "/vastraniImages/Urban Chic/pexels-dhanno-29504058.jpg",
      name: "Cozy Oversized Sweater",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-lara-jameson-8887111.jpg",
      name: "Festive Orange Traditional",
      price: 15000,
    },

    {
      url: "/vastraniImages/Urban Chic/pexels-maail-1399829-2747377.jpg",
      name: "Street Chic Black Dress",
      price: 15000,
    },

    {
      url: "/vastraniImages/Urban Chic/pexels-sraavankumar-5181705.jpg",
      name: "Streetwear Denim Shorts",
      price: 15000,
    },
    {
      url: "/vastraniImages/Urban Chic/pexels-anilsharma65-10463569.jpg",
      name: "Casual Grey Tee & Shorts",
      price: 15000,
    },
  ];
  return (
    <>
      <div className="container my-5">
        <h2 className="textStyle-1 mb-4">URBAN CHIC</h2>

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

export default UrbanChic;
