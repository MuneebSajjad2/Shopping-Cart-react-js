import React from "react";
import { useLocation } from "react-router-dom";

const ConfirmOrder = () => {
  const location = useLocation();
  const totalAmount = location.state?.totalAmount || 0;
  
  return (
    <div>
      Confirm Order with this Address details and this amount {totalAmount}
    </div>
  );
};

export default ConfirmOrder;
