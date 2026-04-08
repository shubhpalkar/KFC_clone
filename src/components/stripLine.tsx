import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const StripBar = () => {

    const cartItem = useSelector((state: any) => state.card.items)
    console.log("cartItem", cartItem)
    const navigate = useNavigate()
    const [showPopup, setShowPopup] = useState(false)
    const location = useLocation()
    const isHomePage = location.pathname === "/signUp"

    const checkCart = () => {
        if (cartItem.length > 0) {
            navigate("/signUp")
        } else {
            setShowPopup(true)
        }
    }

    useEffect(() => {
        if (showPopup) {
            Swal.fire({
                title: "🍗 Uh oh!",
                text: "Your cart is feeling lonely. Add something tasty!",
                confirmButtonText: "OK",
            }).then(() => {
                setShowPopup(false); // reset state after alert closes
            });
        }
    }, [showPopup]);


    return (
        <>
            <div className="flex bg-black p-2 text-center justify-center">
                {!isHomePage ?

                    (
                        <>
                            <h1 className="font-bold text-amber-50 text-center my-auto">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h1>
                            <button className="bg-red-600 addButton" onClick={checkCart}>Start Order</button>
                        </>)
                    : <h1 className="font-bold text-amber-50 text-center my-auto">THANKS FOR VISITING. HOPE WE WILL MEET SOON!!</h1>}
            </div>
        </>
    )
}

export default StripBar;
