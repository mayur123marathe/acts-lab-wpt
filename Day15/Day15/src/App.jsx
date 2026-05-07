import { createContext, useContext, useState } from "react"
import InputFruit from "./components/InputFruit"
import DisplayFruit from "./components/DisplayFruit"

export const fruitContext = createContext({})

function App() {

  const [fruits, setFruits] = useState(["Banana"])
  console.log("context",fruitContext)

  return (
    <>
    <fruitContext.Provider value={{fruits: fruits, setFruits: setFruits}}>
      <InputFruit/>
      <DisplayFruit/>
    </fruitContext.Provider>
    </>
  )
}

export default App
