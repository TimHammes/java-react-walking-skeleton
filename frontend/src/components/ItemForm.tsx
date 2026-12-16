import axios from "axios";
import { useState } from "react";

export interface IItemFormProps {
    onSuccess: () => void;
}

function ItemForm ({onSuccess}: Readonly<IItemFormProps>){
    const [itemName, setItemName] = useState('');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setItemName(event.target.value);
        
    }

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!event.nativeEvent.submitter) return;
        const action: string = (event.nativeEvent.submitter as HTMLButtonElement).value;
        
        if (action === "Add Item"){
         axios
        .post(`${import.meta.env.VITE_API_BASE_URL}/api/items`, {"name":itemName})
        .then((response)=>{
            console.log(response);
        }).then(() => {onSuccess(); setItemName("");})
        .catch((err)=>{
            console.error(err);
        })
        } 
        else if (action === "Delete Item"){
            axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/items/search/deleteByName`, {params: { name: itemName }})
            .then((response)=>{
                console.log(response);
            }).then(() => {onSuccess(); setItemName("");})
            .catch((err)=>{
                console.error(err);
            })
        }
        else{
            console.log("??")
        }
    }
       
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" onChange={handleChange} value={itemName}></input>
            <br></br>
            <input type="submit" value="Add Item"></input>
            <br></br>
            <input type="submit" value="Delete Item"></input>

        </form>
    )
}

export default ItemForm;