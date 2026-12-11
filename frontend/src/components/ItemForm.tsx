import axios from "axios";
import { useState } from "react";

function ItemForm ({onSuccess}){
    const [itemName, setItemName] = useState('');

    const handleChange = (event: React.ChangeEvent<HTMLFormElement>) => {
        setItemName(event.target.value);
        
    }

    const handleSubmit = (event: React.ChangeEvent<SubmitEvent>) => {
        event.preventDefault();
        const action: string = event.nativeEvent.submitter.value;
        if (action == "Add Item"){
         axios
        .post("http://localhost:8081/api/items", {"name":itemName})
        .then((response)=>{
            console.log(response);
        }).then(() => {onSuccess(); setItemName("");})
        .catch((err)=>{
            console.error(err);
        })
        } 

        if (action == "Delete Item"){
            axios.delete("http://localhost:8081/api/items/search/deleteByName", {params: { name: itemName }})
            .then((response)=>{
                console.log(response);
            }).then(() => {onSuccess(); setItemName("");})
            .catch((err)=>{
                console.error(err);
            })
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