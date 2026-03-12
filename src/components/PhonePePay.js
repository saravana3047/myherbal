import API_BASE_URL from "../Config";

const PhonePePay = () => {

  const handlePay = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}api/phonepe/initiate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            amount: 100 // ₹100
          })
        }
      );

      const data = await response.json();

      window.location.href = data.paymentUrl;

    } catch (err) {
      console.error("Payment Error", err);
    }
  };

  return (
    <button onClick={handlePay} className="btn btn-success">
      Pay with PhonePe
    </button>
  );
};

export default PhonePePay;
