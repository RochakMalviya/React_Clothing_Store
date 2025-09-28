import React, { useState } from "react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [items, setItems] = useState([
    {
      url: "/vastraniImages/Bridal Dream/pexels-1054048-12696483.jpg",
      name: "Regal Blue Bridal Lehenga",
      price: 40999.0,
      size: "M",
      quantity: 1,
    },
    {
      url: "/vastraniImages/Bridal Dream/pexels-dhiraj-jain-207743066-12737601.jpg",
      name: "Elegant Golden Red Saree",
      price: 40999.0,
      size: "M",
      quantity: 1,
    },
  ]);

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

  const handleRemove = (index) => {
    setItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  const calculateSubtotal = () => {
    return items
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <div className="container my-5">
      {/* Header Section */}
      <div className="d-flex justify-content-between px-4 align-items-center flex-wrap">
        <h2 className="textStyle-1 mb-4">YOUR CART</h2>
        <Link to={"/"} className="text-black">
          Continue Shopping
        </Link>
      </div>

      {/* Table Header */}
      <div className="d-flex flex-wrap text-secondary fw-bold mt-3">
        <div className="col-lg-6 col-md-6 col-6">Product</div>
        <div className="col-lg-3 col-md-3 col-6 text-center d-none d-md-block">
          Quantity
        </div>
        <div className="col-lg-3 col-md-3 col-6 text-end">Total</div>
      </div>

      <hr />

      {/* Cart Items */}
      {items.map((item, index) => (
        <div className="d-flex flex-wrap align-items-center mb-4" key={index}>
          {/* Product Image */}
          <div className="col-lg-2 col-md-2 col-12 mb-3 mb-md-0 text-center">
            <img
              src={item.url}
              alt={item.name}
              className="cartImg img-fluid rounded"
            />
          </div>

          {/* Product Details */}
          <div className="col-lg-4 col-md-4 col-12 mb-3 mb-md-0">
            <p className="fs-6 fw-bold">{item.name}</p>
            <p className="text-secondary">Rs. {item.price.toFixed(2)}</p>
            <p className="text-secondary">Size - {item.size}</p>
          </div>

          {/* Quantity Control */}
          <div className="col-lg-3 col-md-3 col-6 d-flex justify-content-center align-items-center gap-2 mb-3 mb-md-0">
            <button
              type="button"
              className="btn btn-outline-dark px-2 py-1"
              onClick={() => handleClickSub(index)}
            >
              -
            </button>
            <div className="fw-bold">{item.quantity}</div>
            <button
              type="button"
              className="btn btn-outline-dark px-2 py-1"
              onClick={() => handleClickAdd(index)}
            >
              +
            </button>
            <button
              type="button"
              className="btn btn-outline-danger px-2 py-1"
              onClick={() => handleRemove(index)}
            >
              <i className="fa-solid fa-trash-can"></i>
            </button>
          </div>

          {/* Total Price */}
          <div className="col-lg-3 col-md-3 col-6 text-end">
            Rs. {(item.price * item.quantity).toFixed(2)}
          </div>
        </div>
      ))}
      <hr />

      {/* Subtotal Section */}
      <div className="text-end">
        <div className="d-flex justify-content-end gap-3 fs-5">
          <p className="text-secondary fw-bold">SubTotal:</p>
          <p className="fw-bold">Rs. {calculateSubtotal()}</p>
        </div>
        <p className="text-secondary">
          Tax included. Shipping calculated at checkout.
        </p>
        <button type="button" className="btn btn-dark px-5 rounded-0">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
