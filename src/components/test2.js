<div className="col-md-2 text-center d-flex align-items-center gap-4 me-3">
  {/* profile  */}
  <Link to={"/Login"}>
    <button className="border-0 bg-transparent" type="button">
      <i className="fa-solid fa-user fs-5"></i>
    </button>
  </Link>

  {/* search  */}
  <button
    className="border-0 bg-transparent"
    type="button"
    data-bs-toggle="offcanvas"
    data-bs-target="#offcanvasTop"
    aria-controls="offcanvasTop"
  >
    <i className="fa-solid fa-magnifying-glass fs-5 fw-"></i>
  </button>

  <div
    className="offcanvas offcanvas-top"
    tabIndex="-1"
    id="offcanvasTop"
    aria-labelledby="offcanvasTopLabel"
  >
    <div className="offcanvas-header">
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
      ></button>
    </div>
    <div className="offcanvas-body">
      <form className="col-md-8 mx-auto" role="search">
        <input
          type="search"
          className="form-control col-md-8"
          placeholder="Search..."
          aria-label="Search"
        />
      </form>
    </div>
  </div>
  {/* search end  */}
  {/* button  */}
  <Link to={"/Cart"}>
    <button className="border-0 bg-transparent position-relative" type="button">
      <i className="fa-solid fa-bag-shopping fs-5"></i>
      <span class="position-absolute top-100 start-100 translate-middle badge rounded-pill bg-danger">
        2
      </span>
    </button>
  </Link>
</div>;
