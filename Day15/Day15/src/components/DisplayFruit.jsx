import { useContext } from "react"
import { fruitContext } from "../App"

function DisplayFruit(){
    const {fruits, setFruits} = useContext(fruitContext)
    console.log(fruits)
    return(<>
    <h2>Fruits List </h2>
        <ol>
            {fruits.map(item => 
                <li>{item}</li>
            )}
        </ol>
    </>)
}
export default DisplayFruit