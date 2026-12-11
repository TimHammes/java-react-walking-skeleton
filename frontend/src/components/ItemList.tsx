import { useEffect, useState } from "react";
import axios from "axios"

function ItemList({refresh}){
    const [items, setItems] = useState([]);

    useEffect(()=>{
        axios
        .get("http://localhost:8081/api/items")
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