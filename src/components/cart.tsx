import { useDispatch, useSelector } from "react-redux"
import { addItem, clearItem, removeItem } from "../utils/store/cardSlice";
import defaultImage from "../assets/defaultImage.png"
import { Link } from "react-router-dom";


const CartList = () => {

    const dispatch = useDispatch()
    const cartItem = useSelector((state: any) => state.card.items)

    return (
        <div>
            <div className="flex justify-between">
                <h1 className="titleName">Cart List Items</h1>
                <div>
                <button className="addButton bg-black m-3 clickable" onClick={() => dispatch(clearItem())}>Clear Cart</button>
               <Link to="/signUp"> <button className="addButton bg-red-600 m-3 clickable">Buy Now</button> </Link>
                </div>
            </div>
            <div className="flex flex-wrap justify-around">
                {
                    cartItem.map((list: any, index: number) => {

                        return (
                                <div className="border-2 bg-gray-300 m-3 p flex w-120 h-50 rounded-2xl"  key={index} >
                                    <img src={list.image ? list.image : defaultImage} className="w-30 h-30" />
                                    <div className="p-2 m-3">
                                        <h1>Product Name - {list.name} </h1>
                                        <h2>Count - {list.count} </h2>
                                        <h2 className="font-sans tabular-nums">Price - {Number(list.price) * list.count} ₹</h2>
                                        <button className="addButton bg-blue-500 m-3 clickable" onClick={() => dispatch(
                                            addItem({
                                                name: list.name,
                                                price: list.price,
                                                count: 1,
                                                image: list?.image
                                            })
                                        )}>Add +</button>
                                        <button className="addButton bg-orange-400 m-3 clickable" onClick={() => dispatch(
                                            removeItem({
                                                name: list.name,
                                                price: list.price,
                                                count: 1,
                                                image: list?.image
                                            })
                                        )}>Remove -</button>
                                    </div>
                                </div>
                            )
                    })
                }
            </div>
            
        </div>
    )
}

export default CartList;
