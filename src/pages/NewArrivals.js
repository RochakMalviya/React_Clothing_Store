import React, { useState } from "react";

const NewArrivals = () => {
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
      url: "/vastraniImages/new arrivals/pexels-dhanno-18862631.jpg",
      name: "Ethereal Elegance",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-18932250.jpg",
      name: "Aqua Grace",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-18976989.jpg",
      name: "Teal Tradition",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-19401634.jpg",
      name: "Crimson Comfort",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-20420559.jpg",
      name: "Sunset Serenity",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-20527761.jpg",
      name: "Butterfly Charm",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-28390540.jpg",
      name: "Regal Poise",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-28390558.jpg",
      name: "Golden Bloom",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-28851458.jpg",
      name: "Blush Majesty",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29413534.jpg",
      name: "Midnight Queen",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29413602.jpg",
      name: "Rosy Radiance",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29460549.jpg",
      name: "Vintage Royalty",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29460603.jpg",
      name: "Green Harmony",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29460606.jpg",
      name: "Crimson Classic",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29460609.jpg",
      name: "Timeless Noir",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-dhanno-29460610.jpg",
      name: "Cobalt Stairs",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-filmby-cframeez-553076352-29192729.jpg",
      name: "Golden Grace",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-vikashkr50-27118150.jpg",
      name: "Festive Flame",
      price: "₹15,000",
    },
    {
      url: "/vastraniImages/new arrivals/pexels-vikashkr50-27155546.jpg",
      name: "Garden Glam",
      price: "₹15,000",
    },
  ];

  return (
    <>
      <div className="container my-5">
        <h2 className="textStyle-1 mb-4">NEW ARRIVALS</h2>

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
                  <label className="form-label">To ₹</label>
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

export default NewArrivals;
