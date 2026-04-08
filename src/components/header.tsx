import logo from "../assets/logo.png";
import bucket from "../assets/bucket.png";
import StripBar from "./stripLine";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { clearItem } from "../utils/store/cardSlice";


const Header = () => {

    const [username, setUsername] = useState<string | null>("SignIn");
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const dispatch = useDispatch()

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
    }, [username]);


    const logout = () => {
        localStorage.setItem("username", "SignIn");
        navigate("/");
        window.location.reload();
        dispatch(clearItem())
    };

    const cartItem = useSelector((state: any) =>
        state.card.items.reduce(
            (total: number, item: any) => total + item.count,
            0
        )
    );

    const checkUserStatus = () => {
        if (username == "SignIn") {

            navigate("/signIn")

        } else {
            setOpen(!open)
        }

    }


    return (
        <>
            <div className="flex justify-between m-8">
                <ul className="flex">
                    <Link to="/">
                        <img src={logo} className="w-20 h-10 p m-2" />
                    </Link>
                    <Link to="/"> <li className="p-5 font-bold">Menu</li> </Link>
                    <Link to="promotions"><li className="p-5 font-bold">Deal</li> </Link>
                </ul>

                <ul className="flex justify-items-center">

                    <img className="w-6 h-6 p mt-3" onClick={() => checkUserStatus} src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" />
                    <li className="p-2 font-bold">{`${username} |`}</li>
                    {open && username !== "SignIn" && <div className="absolute right-0 mt-2 bg-white border rounded-xl shadow-lg w-36 z-50">
                        <button
                            onClick={logout}
                            className="w-full px-4 py-2 text-left hover:bg-gray-100 rounded-xl"
                        >
                            Logout
                        </button>
                    </div>}

                    <Link to="cart"> <img src={bucket} className="w-10 h-8" /> </Link>
                    <Link to="cart"><li className="mt-3 mr-6 font-bold">{cartItem}</li></Link>
                </ul>

            </div>
            <div>
                <StripBar />
            </div>
        </>
    )
}

export default Header;
