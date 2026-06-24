import React from "react";
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div>
        Shopping Cart Nav Bar
        <Link to={"/cart"}>
          <button>Cart</button>{" "}
        </Link>
      </div>
    </>
  );
};

export default Navbar;
