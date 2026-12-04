// import { useState } from "react";

// function TakingInput(){

//     const [name, setName]=useState("")
//     const [password, setPass]=useState("")
//     const [email, setEmail]=useState("")

//     return(
//         <>
       
//         <input type="text" value={name} placeholder="Enter Name" onChange={(event)=>{setName(event.target.value)}}/> <br />
//         <input type="password" value={password} placeholder="Enter password" onChange={(event)=>{setPass(event.target.value)}}/> <br />
//         <input type="email" value={email} placeholder="Enter email" onChange={(event)=>{setEmail(event.target.value)}}/> <br />

//         <button onClick={()=>{setName(""); setPass(""); setEmail("")}}>Clear</button>
//         <button style={{margin : 10}} onClick={()=>{if(name && password && email){alert("SignUp successfully"); setName(""); setPass(""); setEmail("")} else{alert("Please fill the details first")}}}>Submit</button>
//         {name?<h4> Name : {name}</h4>:null}
//         {password?<h4> Password : {password}</h4>:null}
//         {email?<h4> Email : {email}</h4>:null}
//         </>
//     )
// }
// export default TakingInput;
