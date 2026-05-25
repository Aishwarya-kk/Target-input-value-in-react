import { useState } from "react";

function Form(){
    const[text,setText]=useState("");
    return(
        <>
        <input type="text"
        value={text}
        onChange={(e)=>{
            setText(e.target.value);
        }} />
        <h1>input form value:{text}</h1>
        </>
    )
}
export default Form;