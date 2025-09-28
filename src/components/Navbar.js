import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { LikeDataContext } from "..//Data/LikeDataContext"; // Importing the context

const Navbar = () => {
  const { likeData, setLikeData } = useContext(LikeDataContext); // Use contextfunction
  const { trending, setTrending } = useContext(LikeDataContext); // Use context
  const { homeArrival, setHomeArrival } = useContext(LikeDataContext); // Use context
  const { urbanChic, seturbanChic } = useContext(LikeDataContext); // Use context

  const handleRemoveFromWishlist = (itemId) => {
    const itemToRemove = likeData[itemId];

    // Update the trending list
    setTrending((prevTrending) =>
      prevTrending.map((item) =>
        item.img === itemToRemove.img ? { ...item, like: false } : item
      )
    );

    setHomeArrival((prevHomeArrival) =>
      prevHomeArrival.map((item) =>
        item.img === itemToRemove.img ? { ...item, like: false } : item
      )
    );

    seturbanChic((prevurbanChic) =>
      prevurbanChic.map((item) =>
        item.img === itemToRemove.img ? { ...item, like: false } : item
      )
    );

    // Remove the item from likeData
    setLikeData((prevLikeData) => prevLikeData.filter((_, i) => i !== itemId));
  };

  return (
    <header className="d-flex flex-wrap align-items-center justify-content-between py-3 border-bottom shadow">
      <div className="col-md-3 mb-2 mb-md-0 d-flex align-items-center justify-content-center">
        <button
          className="btn btn-outline-dark d-md-none me-2"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
          aria-controls="offcanvasNavbar"
        >
          <span className="navbar-toggler-icon">
            <i className="fa-solid fa-bars"></i>
          </span>
        </button>
        <Link
          to="/"
          className="d-inline-flex link-body-emphasis text-decoration-none"
        >
          <h1 className="m-0 text-center textStyle-1">VASTRANI</h1>
        </Link>
      </div>

      {/* Mobile Offcanvas */}
      <div
        className="offcanvas offcanvas-start d-md-none"
        tabIndex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
            VASTRANI
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="nav flex-column text-center">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 text-secondary"
                }
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/NewArrivals"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 text-secondary"
                }
              >
                NEW ARRIVALS
              </NavLink>
            </li>
            <li className="nav-item dropdown textStyle-customDropdown">
              <NavLink
                to="/collections"
                end
                className={({ isActive }) =>
                  isActive || window.location.pathname.includes("/collections/")
                    ? "nav-link px-3 dropdown-toggle text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 dropdown-toggle text-secondary"
                }
                id="collectionsDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                SHOP BY COLLECTIONS
              </NavLink>
              <ul
                className="dropdown-menu"
                aria-labelledby="collectionsDropdown"
              >
                <li>
                  <NavLink
                    to="/collections/UrbanChic"
                    className="dropdown-item"
                  >
                    Urban Chic
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/collections/TimelessElegance"
                    className="dropdown-item"
                  >
                    Timeless Elegance
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/collections/BridalDreams"
                    className="dropdown-item"
                  >
                    Regal Bridal Dreams
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/collections/GracefulHeritage"
                    className="dropdown-item"
                  >
                    Graceful Heritage
                  </NavLink>
                </li>
              </ul>
            </li>
            <li>
              <NavLink
                to="/BestSeller"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 text-secondary"
                }
              >
                BEST SELLERS
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Sale"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 text-secondary"
                }
              >
                SALE'S
              </NavLink>
            </li>
          </ul>
        </div>
      </div>

      {/* Desktop Navbar */}
      <ul className="nav d-none d-md-flex justify-content-center mb-2 mb-md-0">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                : "nav-link px-3 text-secondary"
            }
          >
            HOME
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/NewArrivals"
            className={({ isActive }) =>
              isActive
                ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                : "nav-link px-3 text-secondary"
            }
          >
            NEW ARRIVALS
          </NavLink>
        </li>
        <li className="nav-item dropdown textStyle-customDropdown">
          <NavLink
            to="/collections"
            end
            className={({ isActive }) =>
              isActive || window.location.pathname.includes("/collections/")
                ? "nav-link px-3 dropdown-toggle text-black border-bottom border-1 border-dark"
                : "nav-link px-3 dropdown-toggle text-secondary"
            }
            id="collectionsDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            SHOP BY COLLECTIONS
          </NavLink>
          <ul className="dropdown-menu" aria-labelledby="collectionsDropdown">
            <li>
              <NavLink to="/collections/UrbanChic" className="dropdown-item">
                Urban Chic
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/collections/TimelessElegance"
                className="dropdown-item"
              >
                Timeless Elegance
              </NavLink>
            </li>
            <li>
              <NavLink to="/collections/BridalDreams" className="dropdown-item">
                Regal Bridal Dreams
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/collections/GracefulHeritage"
                className="dropdown-item"
              >
                Graceful Heritage
              </NavLink>
            </li>
          </ul>
        </li>
        <li>
          <NavLink
            to="/BestSeller"
            className={({ isActive }) =>
              isActive
                ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                : "nav-link px-3 text-secondary"
            }
          >
            BEST SELLERS
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Sale"
            className={({ isActive }) =>
              isActive
                ? "nav-link px-3 text-black border-bottom border-1 border-dark"
                : "nav-link px-3 text-secondary"
            }
          >
            SALE'S
          </NavLink>
        </li>
      </ul>

      {/* Icons */}
      <div className="col-md-2 text-center d-flex align-items-center gap-4 me-3">
        <Link to={"/Login"}>
          <button className="border-0 bg-transparent" type="button">
            <i className="fa-solid fa-user fs-5"></i>
          </button>
        </Link>

        <button
          className="border-0 bg-transparent"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasSearch"
          aria-controls="offcanvasSearch"
        >
          <i className="fa-solid fa-magnifying-glass fs-5 fw-"></i>
        </button>

        <div
          className="offcanvas offcanvas-top"
          tabIndex="-1"
          id="offcanvasSearch"
          aria-labelledby="offcanvasSearchLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasSearchLabel">
              Search
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body col-lg-6 col-md-10 col-12 mx-auto">
            <form>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for products"
                />
              </div>
              <button type="submit" className="btn btn-dark  px-5">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Like Button and Wishlist Offcanvas */}
        <Link to={"#"}>
          <button
            className="border-0 bg-transparent"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
            aria-controls="offcanvasRight"
          >
            <i className="fa-regular fa-heart fs-5"></i>
          </button>

          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasRight"
            aria-labelledby="offcanvasRightLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasRightLabel">
                My Wishlist
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              {likeData.length > 0 ? (
                likeData.map((item, index) => (
                  <div
                    className="likeContainer d-flex flex-wrap align-items-center my-3 p-2"
                    key={index} // Use item's unique ID as key
                  >
                    <div className="d-flex justify-content-between w-100">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="img-fluid"
                        style={{
                          maxWidth: "80px", // Adjusted size
                          height: "auto",
                          objectFit: "contain",
                        }}
                      />
                      <div className="d-flex flex-column flex-grow-1 px-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <p className="fw-bold m-0">{item.title}</p>
                            <p className="m-0 text-muted">
                              Rs. {item.price} INR
                            </p>
                          </div>
                          <button
                            type="button"
                            className="border-0 bg-white p-2"
                            aria-label="Remove item"
                            onClick={() => handleRemoveFromWishlist(index)} // Pass item id to remove function
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </div>
                        <button
                          type="button"
                          className="btn btn-dark mt-2 w-100"
                        >
                          Add To Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No items in your wishlist yet.</p>
              )}
            </div>
          </div>
        </Link>

        <Link to={"/Cart"}>
          <button
            className="border-0 bg-transparent position-relative"
            type="button"
          >
            <i className="fa-solid fa-bag-shopping fs-5"></i>
            <span className="position-absolute top-100 start-100 translate-middle badge rounded-pill bg-danger">
              2
            </span>
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
