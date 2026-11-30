import { useState } from "react"
import Color from "./Color"
import {Fruits} from "./Color"
function neww(){
  return (
   <div>
     <h1>Number Counter</h1>
     <CountNum />
   </div>
  )
}

function CountNum(){
  const [numm , setNum] = useState(1)
  function increase(){
    setNum (numm + 1)
  }
  function decrease(){
    setNum (numm - 1)
  }
  return(
    <div>
      <h1>Number : {numm}</h1>
      <button onClick={increase}>Increase Number</button> <br />
      <button onClick={decrease}>Decrease Number</button>
    </div>
  )
}


export default neww