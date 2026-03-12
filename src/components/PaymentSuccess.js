import { useEffect } from "react";
import API_BASE_URL from "../Config";
const PaymentSuccess = () => {

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const txnId = params.get("merchantTransactionId");

    if (txnId) {
      fetch( `${API_BASE_URL}api/phonepe/status/${txnId}`)
        .then(res => res.json())
        .then(data => {
          console.log("Payment Status", data);
        });
    }
  }, []);

  return <h3>Payment Processing...</h3>;
};

export default PaymentSuccess;
