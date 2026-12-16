import { useEffect, useState } from "react";
import axios from "axios"
import type { Item } from "../types/Item";

export interface IItemListProps {
    refresh: number

}

function ItemList({refresh}: Readonly<IItemListProps>){
    const [items, setItems] = useState<Item[]>([]);

    useEffect(()=>{
        axios
        .get(`${import.meta.env.VITE_API_BASE_URL}/api/items`)
        .then((response)=>{
            console.log(response);
            console.log(response.data)
            setItems(response.data._embedded.items);
        })
        .catch((err)=>{
            console.error(err);
        })
    },[refresh]);

    return (
        <table>
            <tbody>
                 {
                items.map((item) => <tr key={item.id}><td>{item.name}</td></tr>)
            }
            </tbody>
        </table>
    );
};

export default ItemList;