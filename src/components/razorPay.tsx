import { useNavigate } from "react-router-dom";
import { clearItem } from "../utils/store/cardSlice";
import { useDispatch } from "react-redux";
import { Toast } from "../utils/toast";

const RazorpayDemo = ({ finalPrice }: { finalPrice: number }) => {
  const navigate = useNavigate()
    const dispatch = useDispatch()

  const handlePayment = () => {

    const options = {
      key: "rzp_test_SBfju50vxxq7bB", // TEST KEY ONLY
      amount: finalPrice * 100, // Razorpay works in paise
      currency: "INR",
      name: "KFC Demo",
      description: "Food Order Payment",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/bf/KFC_logo.svg",

      handler: function (response: any) {
        // alert("Payment Successful 🎉");
        console.log("Payment ID:", response.razorpay_payment_id);
        Toast.fire({
                        icon: "success",
                        title: "OTP Verified ✅",
                    });
        navigate("/");
        dispatch(clearItem())
      },

      prefill: {
        name: "Demo User",
        email: "demo@test.com",
        contact: "9999999999",
      },

      theme: {
        color: "#E4002B",
      },
    };

    const razorpay = new (window as any).Razorpay(options)
    razorpay.open();
  };

  return (
    <button
      className="w-full addButton bg-green-500 hover:bg-green-600 transition text-white"
      onClick={handlePayment}
    >
      Proceed to Pay ₹{finalPrice}
    </button>
  );
};

export default RazorpayDemo;
