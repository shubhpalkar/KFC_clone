import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../utils/store/store";
import Shimmer from "./shimmer";
import coupon from "../assets/coupon2.jpg";
import { Link } from "react-router-dom";
import { addItem } from "../utils/store/cardSlice";

const Promotions = () => {

    const dispatch = useDispatch();

    const promotionList = useSelector((state: RootState) => state.menu.productById[0])

    console.log("promotionList", promotionList)

    return promotionList.products.length === 0 ? <Shimmer /> : (
        <>
            <h1 className="text-5xl p-2">Promotion Coupons</h1>
            <div className="flex flex-wrap m-10">
                {
                    promotionList?.products?.map((m: any) => {

                        if (m?.content?.image?.mainImage) {

                            return (

                                <div className="border border-black p-3 m-3 w-64 bg-gray-400" key={m.id}>
                                    <div className="relative w-full h-40 overflow-hidden rounded-2xl">

                                        <img
                                            src={coupon}
                                            alt="Coupon"
                                            className="absolute inset-0 w-full h-full object-cover"
                                        />

                                        <img
                                            src={m?.content?.image?.mainImage}
                                            alt={m?.name}
                                            className="absolute z-10 top-1/2 left-1/2 w-28 h-28 -translate-x-1/2 -translate-y-1/2 rounded-2xl"
                                        />
                                    </div>

                                    <h1 className="font-serif text-center mt-2">{m?.name}</h1>

                                    <div className="flex justify-center mt-3">
                                        <Link to="/signUp"> <button className="bg-black addButton"
                                            onClick={() => {
                                                if (!m?.name || m?.items?.[0]?.additionalProperties?.[1].value <= 0) return;

                                                dispatch(
                                                    addItem({
                                                        name: m?.name,
                                                        price: m?.items?.[0]?.additionalProperties?.[1].value,
                                                        count: 1,
                                                        image: m?.content?.image?.mainImage
                                                    })
                                                )
                                            }}>
                                            Apply Coupon
                                        </button>
                                        </Link>
                                    </div>
                                </div>
                            )
                        }
                    })
                }
            </div>
        </>
    )


}

export default Promotions;
