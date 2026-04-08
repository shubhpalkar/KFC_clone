import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import type { RootState } from "../utils/store/store";
import { addItem } from "../utils/store/cardSlice";
import defaultImage from "../assets/defaultImage.png"

const MenuList = () => {
    const { id } = useParams<{ id: string }>()

    const dispatch = useDispatch()

    const productList = useSelector((state: RootState) => {
        return (id ? (state.menu.categoriesById[id]) : null)
    })

    console.log("productList", productList?.products)

    return (
        <>
            <h1 className="text-5xl p-2">{productList?.name}</h1>
            <div className="flex flex-wrap m-10">
                {
                    productList?.products?.map((m: any) => {
                        let isVeg = "True"
                        isVeg = m.items?.[0]?.additionalProperties?.[0].value;
                        const rawPrice = m?.items?.[0]?.additionalProperties?.[3]?.value;

                        const price = rawPrice ? Number(rawPrice) / 100 : 0;

                    
                            return price > 0 && (
                                <div className="border border-black p-3 m-3 w-64" key={m.id}>
                                    <img
                                        src={m?.content?.image?.mainImage ? m?.content?.image?.mainImage : defaultImage}
                                        className="w-48 h-48 m-auto"
                                    />

                                    <div className="bg-gray-100 flex grow flex-col p-2">

                                        <h1 className="text-center">{m?.name}</h1>

                                        <div className="flex items-center gap-2 mt-2">
                                            {price > 0 ? <h3>₹ {price}</h3> : <h3 className="text-gray-400">Price not available</h3>}
                                            <img
                                                src={isVeg === "True"
                                                    ? "https://online.kfc.co.in/static/media/Veg_dot_Icon.d1a3902d.svg"
                                                    : "https://online.kfc.co.in/static/media/Non_veg_dot_Icon.d975d1f9.svg"}
                                                className="w-4 h-4"
                                            />
                                        </div>

                                        <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                                            {m?.content?.shortDescription}
                                        </p>

                                        <button className="bg-red-600 addButton clickable"
                                            onClick={() => {
                                                  if (!m?.name || price <= 0) return;

                                                dispatch(
                                                addItem({
                                                    name: m?.name,
                                                    price: price,
                                                    count: 1,
                                                    image: m?.content?.image?.mainImage
                                                })
                                            )
                                            }}>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>


                            )
                        
                    })
                }
            </div>


        </>
    )
}


export default MenuList;

