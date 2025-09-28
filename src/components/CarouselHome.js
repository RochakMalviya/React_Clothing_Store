import React from "react";

const CarouselHome = () => {
  return (
    <div
      id="myCarousel"
      className="carousel slide mb-6"
      data-bs-ride="carousel"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="0"
          className=""
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="1"
          aria-label="Slide 2"
          className=""
        ></button>
        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="2"
          aria-label="Slide 3"
          className="active"
          aria-current="true"
        ></button>
        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="3"
          aria-label="Slide 4"
          className=""
        ></button>
      </div>
      <div className="carousel-inner">
        {/* 1 */}
        <div className="carousel-item">
          <img
            src="/vastraniImages/bg/1.jpg"
            className="d-block w-100 img-1"
            alt="Slide 1"
          />
          <div className="container">
            <div className="carousel-caption text-end">
              <h1 style={{ fontFamily: "Satisfy" }}>Season End Sale 40% off</h1>
              {/* <p className="opacity-75">
                Some representative placeholder content for the first slide of
                the carousel.
              </p> */}
              <p>
                {/* <a className="btn btn-lg btn-primary" href="#">
                  Sign up today
                </a> */}
              </p>
            </div>
          </div>
        </div>
        {/* 2 */}
        <div className="carousel-item">
          <img
            src="/vastraniImages/bg/2.jpg"
            className="d-block w-100 img-2"
            alt="Slide 2"
          />
          <div className="container">
            <div className="carousel-caption text-start text-dark">
              <p className="m-0">Elevate Your</p>
              <h1 style={{ fontFamily: "Satisfy" }}>Celebration Style</h1>
              <p>New Arrival just Dropped</p>
              <p>
                {/* <a className="btn btn-lg btn-primary" href="#">
                  Learn more
                </a> */}
              </p>
            </div>
          </div>
        </div>
        {/* 3 */}
        <div className="carousel-item active">
          <img
            src="/vastraniImages/bg/3.jpg"
            className="d-block w-100 img-3"
            alt="Slide 3"
          />
          <div className="container">
            <div className="carousel-caption text-end ">
              <h1 style={{ fontFamily: "Satisfy" }}>Trendy</h1>
              {/* <p>
                Some representative placeholder content for the third slide of
                this carousel.
              </p> */}
              <p>
                {/* <a className="btn btn-lg btn-primary" href="#">
                  Browse gallery
                </a> */}
              </p>
            </div>
          </div>
        </div>
        {/* 4 */}
        <div className="carousel-item">
          <img
            src="/vastraniImages/bg/5.jpg"
            className="d-block w-100 img-4"
            alt="Slide 4"
          />
          <div className="container d-flex justify-content-center align-items-center">
            <div className="carousel-caption text-end ">
              <h1 style={{ fontFamily: "Satisfy" }}>Symphony</h1>
              {/* <p>
                Some descriptive content for the last slide in the carousel.
              </p> */}
              <p>
                {/* <a className="btn btn-lg btn-primary" href="#">
                  Explore Now
                </a> */}
              </p>
            </div>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#myCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#myCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default CarouselHome;
