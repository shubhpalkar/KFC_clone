import MenuList from "../../../src/components/menuList";

export default function MenuListPage({ params }: { params: { id: string } }) {
  return <MenuList id={params.id} />;
}


