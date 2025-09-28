import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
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
        <a
          href="/"
          className="d-inline-flex link-body-emphasis text-decoration-none"
        >
          <h1 className="m-0 text-center textStyle-1">VASTRANI</h1>
        </a>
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
            {/* Dropdown for Mobile */}
            <li className="nav-item dropdown textStyle-customDropdown">
              <NavLink
                to="/collections"
                end
                className={({ isActive }) =>
                  isActive || window.location.pathname.includes("/collections/")
                    ? "nav-link px-3 dropdown-toggle text-black border-bottom border-1 border-dark"
                    : "nav-link px-3 dropdown-toggle text-secondary"
                }
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                SHOP BY COLLECTIONS
              </NavLink>
              <ul
                className="dropdown-menu "
                aria-labelledby="dropdownMenuButton"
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
        {/* Dropdown for Desktop */}
        <li className="nav-item dropdown textStyle-customDropdown">
          <NavLink
            to="/collections"
            end
            className={({ isActive }) =>
              isActive || window.location.pathname.includes("/collections/")
                ? "nav-link px-3 dropdown-toggle text-black border-bottom border-1 border-dark"
                : "nav-link px-3 dropdown-toggle text-secondary"
            }
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            SHOP BY COLLECTIONS
          </NavLink>
          <ul className="dropdown-menu " aria-labelledby="dropdownMenuButton">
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
          data-bs-target="#offcanvasTop"
          aria-controls="offcanvasTop"
        >
          <i className="fa-solid fa-magnifying-glass fs-5"></i>
        </button>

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
