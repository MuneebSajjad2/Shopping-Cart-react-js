import React from 'react'
import { Link, useLocation } from 'react-router-dom';

const Checkout = ({totalamount}) => {

    const location = useLocation();

     const totalAmount = location.state?.totalAmount || 0;
  return (
    <div>
        Check Out Form

        <form>Address Form</form>

        <div> Total Amount : {totalAmount}</div>

        <Link to='/confrimOrder' state={{totalAmount: totalAmount}}>Confirm Order</Link>
    </div>
  )
}

export default Checkout
