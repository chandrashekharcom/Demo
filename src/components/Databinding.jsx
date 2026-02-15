import React, { useRef, useState,useEffect } from 'react'
function Databinding() {
const name = "Code Partner";
const[firstname,setFirstname]=useState("John");
const addressref=useRef();

const handleclick = (e)=>{
    e.target.value="i am clicked"
    alert("Button clicked");

    addressref.current.style.border="2px solid red";
    addressref.current.focus();
    addressref.current.value="Delhi India";

    setTimeout(() => {
        e.target.value="Click me"
    }, 1000);
}

const handlechange=(e)=>{
setFirstname(e.target.value);
}

useEffect(()=>{
    console.log("no array component mounted");
},[firstname])


// useEffect(()=>{
//     console.log("empty[] component mounted");
// },[])


// useEffect(()=>{
//     console.log("firstname component mounted");
// },[firstname])






    return (
        <>
        <h4>data binding</h4>
        <h5>{name}</h5>
<input type="button" value="Click me" onClick={(e)=>handleclick(e)} />
 <div>
    Enter your name: <input type="text" value={firstname} onChange={(e)=>handlechange(e)} />
    <h3>Your name is: {firstname}</h3>
 </div>
<div>
    Enter your address: <input type="text" ref={addressref} />
   
</div>
        </>
    )
}

export default Databinding