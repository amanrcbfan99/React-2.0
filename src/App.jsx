// import { useState } from "react"
// import Color from "./Color"
// import {Fruits} from "./Color"

// console.log("Hello World")
// const obj = {
//   Name :  "Aman",
//   Surname : "Kashyap",
//   Religion : "Hindu" 
// }
// function neww(){
//   return (
//    <div>
//      <h1>Number Counter</h1>
     
//      <CountNum /> 
//      <Bodyy/>
//      <Color object={obj} >
//      <h1>Aman Kashyap</h1>
//       <h1>Vicky Kashyap</h1>
      

//      </Color>
//    </div>
//   )
// }
// function Bodyy(){
//   const [element, setelement]=useState(true)
//   function changeState(){
//     setelement(!element)
//   }
//   return(
//     <div>
//       <button onClick={changeState}>Toggle</button>
//       {element?<h1>Aman Kashyap</h1>: null}
      
//     </div>
//   )
// }

// function CountNum(){
//   const [numm , setNum] = useState(1)
//   function increase(){
//     setNum (numm + 1)
//   }
//   function decrease(){
//     setNum (numm - 1)
//   }
//   return(
//     <div>
//       <h1>Number : {numm}</h1>
//       <button onClick={increase}>Increase Number</button> <br />
//       <button onClick={decrease}>Decrease Number</button>
//     </div>
//   )
// }

// import TakingInput from "./Input"

// function Neww(){
//   return (
//     <div>
//     <h1>Select</h1>
//     <TakingInput/>
//     </div>
//   )
// }

import Categories from './Select';
function Learning(){
  return (
    <>
    <h1>Fill out the form</h1>
    <Categories/>
    </>
  )
}
export default Learning