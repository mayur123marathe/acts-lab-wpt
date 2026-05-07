import { useContext } from "react"
import {fruitContext} from "../App"


export default function InputFruit(){

    const {fruits, setFruits} = useContext(fruitContext);
    const addFruit = function(e){
        e.preventDefault()
        var fruitName= e.target.fruit.value
        setFruits([...fruits,fruitName])
    }
    return(<>
    <form onSubmit={addFruit}>
    <input name="fruit" type="text">
    </input>
    <button type = "submit">Add</button>
    </form></>)
}