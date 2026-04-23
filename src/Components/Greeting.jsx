import React, { useState } from "react";

export default function Greeting() {
   // let name = "Likhitha";
   let [name, setName] = useState("Likhitha");
    const update = () => {
        setName("Likhitha Kodnest");
    }
    return (
        <div>
            <h1>Hello {name}</h1>
            <button onClick={update}>Clik me</button>
            {/* <h2>Hello! {props.fname} and age is {props.age}</h2> */}
        </div>
    )
}