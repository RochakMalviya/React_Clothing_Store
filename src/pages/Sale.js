import React, { useState } from "react";

const Sale = () => {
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
  const salesArrivals = [
    {
      url: "/vastraniImages/Sales/pexels-daredevil-27139278.jpg",
      name: "Royal Blue Splendor",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
    {
      url: "/vastraniImages/Sales/pexels-darina-belonogova-7208718.jpg",
      name: "Modern Chic Charm",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
    {
      url: "/vastraniImages/Sales/pexels-lara-jameson-8887111.jpg",
      name: "Sunset Glow Anarkali",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
    {
      url: "/vastraniImages/Sales/pexels-rdne-7686285.jpg",
      name: "Golden Saree Elegance",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
    {
      url: "/vastraniImages/Sales/pexels-rdne-7686311.jpg",
      name: "Vibrant Coral Drape",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
    {
      url: "/vastraniImages/Sales/pexels-thrissurkaranphotography-18536019.jpg",
      name: "Ivory Grace Saree",
      price: "₹15,000",
      discounted_price: "₹10,500",
    },
  ];

  return (
    <>
      <div className="container my-5">
        <h2 className="textStyle-1 mb-4">END OF SEASON SALE</h2>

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
                  <label className="form-label">From ₹ </label>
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

            <p className="m-0">{salesArrivals.length} Products</p>
          </div>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap mt-3">
          {salesArrivals.map((set, index) => (
            <div className="bsCard my-3  bsCard-hover-container" key={index}>
              <div className="imgContainer img-hover-container">
                <img className="trendImg img-hover" src={set.url} alt={index} />
                <div className="img-hover-overlay">30% - Discount</div>
              </div>
              <h5 className="mt-2 fs-6 handlee-regular text-hover-underline">
                {set.name}
              </h5>
              <p className="mb-1 fs-6 handlee-regular text-hover-underline">
                Rs.{" "}
                <span className="text-decoration-line-through text-secondary">
                  {set.price}
                </span>{" "}
                &nbsp;
                {set.discounted_price}&nbsp;{" "}
                <span className=" text-danger">- 30%</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Sale;
