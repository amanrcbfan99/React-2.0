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

// import Categories from './Select';
// function Learning(){
//   return (
//     <>
//     <h1>Fill out the form</h1>
//     <Categories/>
//     </>
//   )
// }
// export default Learning


// import { useState } from "react";
// import Clock from "./Clock";
// function First(){
//   let [color, setColor]=useState("black")
//   return (
//     <>
//   <div style={{
//     height : "400px" ,
//     width  : "400px" ,
//     border : "solid 2px black",
//     borderRadius : "50%",
//     display : "flex",
//     flexDirection : "column",
//     alignItems : "center",
//     justifyContent : "center"
//        }}    >
//     <h1 style={{fontSize : "50px"}}>Current Time</h1>
//     <Clock colors={color}/>
//     <select onChange={(event)=>{setColor(event.target.value)}} style={{width : "200px", textAlign : "center"}}>
//       <option value="black">Black</option>
//       <option value="red">Red</option>
//       <option value="blue">Blue</option>
//       <option value="green">Green</option>

//     </select>
//     </div>
//     </>
//   )
// }

// export default First
// import { useState } from "react";
// import User from "./user.jsx";

// function MainUser(){
//    const [textColor, setTextColor]=useState("black")
//    const [bgColor, setBgColor]=useState("yellow")
// return (
//    <>
//    <button onClick={()=>{setTextColor("red"); setBgColor("skyblue")}} value={"red"}>Red</button>
//    <button onClick={()=>{setTextColor("blue"); setBgColor("pink")}} value={"white"}>Blue</button>
//    <User textColor={textColor} bgColor={bgColor}/>
//    </>
// )
// }
// export default MainUser
import MyForm from "./Form"

function Main(){
   return (
      <>
      <h1>SignUp</h1>
      <MyForm/>
      </>
   )
}
export default Main