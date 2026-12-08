import {useFormStatus} from  "react-dom"

 function SubmitBtn(){
    const {pending} = useFormStatus()
    return (
      <button disabled={pending} type="submit">{pending? "Submitting": "Submit"}</button>
    )
}


function MyForm(){

    async function handleSubmit() {
    await new Promise(resolve => setTimeout(resolve, 2000))

}
    return(
       <>
        <form action={handleSubmit}>
            <input type="text" placeholder="Enter UserName"/> <br /> <br />
            <input type="email" placeholder="Enter email" /><br /> <br />
            <input type="password" placeholder="set password"/><br /> <br />
            <SubmitBtn />
        </form>
        
       </>
    )
}

export default MyForm