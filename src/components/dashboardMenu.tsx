import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setMenu } from "../utils/store/menuSlice";
import type { RootState } from "../utils/store/store";
import Shimmer from "./shimmer";

const MenuCatergory = () => {
    const list = useSelector((state: RootState) => state.menu)
    const dispatch = useDispatch()

    useEffect(() => {
        async function getData() {
            const response = await getMenuList()
            dispatch(setMenu(response?.[0]?.categories))
        }

        if (list.productById.length === 0) {
            getData();
        }

    }, [])

    return list.productById.length === 0 ? <Shimmer/> : (
        <>
            <h1 className="text-5xl p-2">Menu categories</h1>
            <div className="flex flex-wrap m-10">
                {
                    list?.productById?.map((m: any) => {

                        if (m?.content?.image?.mainImage) {

                            return (
                                <Link to={`/menuList/${m.id}`} key={m.id}>
                                    <div className="border border-black p-3 m-3 w-64" key={m.id}>
                                        <img src={m?.content?.image?.mainImage} className="w-48 h-48 m-auto" />
                                        <h1 className="font-serif text-center">{m?.name}</h1>
                                    </div>
                                </Link>
                            )
                        }
                    })
                }
            </div>
        </>
    )
}

const getMenuList = async () => {

    const data = await fetch("https://orderserv-kfc-apac-olo-api.yum.com/dev/v1/catalogs/15895bb59f7b4bb588ee933f8cd5344a/KFCIndiaMenu-Generic")

    const value = await data.json()
    return value.categories;
}

export default MenuCatergory;
