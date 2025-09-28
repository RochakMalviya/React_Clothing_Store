import React, { useState } from "react";
import { soloData } from "../../Data/masterData";

const Maple = () => {
  const [items, setItems] = useState([...soloData]);

  // Image Switching Functionality
  const [selectedImage, setSelectedImage] = useState(items[0]?.img || "");

  // Quantity Handlers
  const handleClickSub = (index) => {
    setItems((prevItems) =>
      prevItems.map((item, i) =>
        i === index && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleClickAdd = (index) => {
    setItems((prevItems) =>
      prevItems.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  return (
    <div className="container my-5">
      {items.map((item, index) => (
        <div className="row gy-5" key={index}>
          {/* Image Section */}
          <div className="col-12 col-md-6 d-flex flex-column gap-3">
            <div className="mainImgContainer mb-3">
              <img
                src={selectedImage || item.img}
                alt={item.name}
                className="img-fluid w-100 rounded"
                style={{
                  maxHeight: "650px",
                  objectFit: "cover",
                }}
              />
            </div>
            {/* Thumbnail Images */}
            <div className="d-flex justify-content-center gap-2">
              {[
                item.img,
                item.subImg1,
                item.subImg2,
                item.subImg3,
                item.subImg4,
              ]
                .filter(Boolean) // Ensure no null images
                .map((imgSrc, i) => (
                  <img
                    key={i}
                    src={imgSrc}
                    alt={`${item.name}-thumb-${i}`}
                    className="img-thumbnail rounded"
                    style={{
                      width: "60px",
                      height: "60px",
                      cursor: "pointer",
                      objectFit: "cover",
                      border: selectedImage === imgSrc ? "2px solid #000" : "",
                    }}
                    onClick={() => setSelectedImage(imgSrc)}
                  />
                ))}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="col-12 col-md-6">
            <p className="text-secondary">VASTRANI</p>
            <h2 className="fs-1 fw-normal">{item.name}</h2>
            <p className="fs-4 mt-2">Rs. {item.price} INR</p>
            <p className="text-secondary">
              Tax included. Shipping calculated at checkout.
            </p>

            {/* Size Options */}
            <div className="my-3">
              <p className="text-secondary mb-2">Size:</p>
              <div className="d-flex gap-3">
                {["S", "M", "L"].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="btn btn-outline-dark"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="my-3">
              <p className="text-secondary mb-2">Quantity:</p>
              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline-dark px-3"
                  onClick={() => handleClickSub(index)}
                >
                  -
                </button>
                <span className="fw-bold">{item.quantity}</span>
                <button
                  type="button"
                  className="btn btn-outline-dark px-3"
                  onClick={() => handleClickAdd(index)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4">Some description about this product.</p>

            {/* Additional Offers */}
            <div className="mt-4">
              <p className="fw-bold text-secondary">Additional Offers:</p>
              <div className="alert alert-primary d-flex align-items-center gap-3">
                <i className="fa-solid fa-tags"></i>
                <div>
                  Minimum purchase of ₹9,999 and get ₹999 OFF, Use code
                  <strong> FORYOU999</strong>.
                </div>
              </div>
              <div className="alert alert-primary d-flex align-items-center gap-3">
                <i className="fa-solid fa-tags"></i>
                <div>
                  Minimum purchase of ₹15,999 and get ₹1500 OFF, Use code
                  <strong> FORYOU1500</strong>.
                </div>
              </div>
            </div>

            {/* Buttons */}
            <button
              type="button"
              className="btn btn-outline-dark w-100 mt-4 p-2 rounded-0"
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="btn btn-dark w-100 mt-2 p-2 rounded-0"
            >
              Buy It Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Maple;
