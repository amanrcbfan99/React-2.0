function Color(){
    function clickEvent(){
        alert("Button Clicked")
    }
    return(
        <div>
            <button onClick={clickEvent} >Click Me</button>
        <h1>Red</h1>
        <h1>Green</h1>
        <h1>Yellow</h1>
    </div>
    )
}

 export function Fruits(){
    return(
       <div>
            <h1>Apple</h1>
            <h1>Orange</h1>

       </div>
    )
}
export default Color