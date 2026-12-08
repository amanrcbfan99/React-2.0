// import { useEffect, useState } from "react";

// function Clock({colors}){

//     let[time, setTime]= useState(new Date())
//     useEffect(()=>{
//         let timer = setInterval(()=>{
//             setTime(new Date())
//         })

//         return ()=>{
//             clearInterval(timer)
//         }
//     }, [])
//     return(
//         <div>
//             <div style={{border : "solid 1 black" , color : colors }} id="box">
//                 <h1>{time.toLocaleTimeString()}</h1>
//             </div>
//         </div>
//     )
// }

// export default Clock;