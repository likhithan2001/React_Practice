import React, { useState } from "react";
import { useEffect } from "react";

export default function Count() {
  let [count, setCount] = useState(0);
  let inc = () => {
        setCount(count++);
  }
  let dec = () => {
        setCount(count =  count - 1);
  }
  let res = () => {
    count = 0;
        setCount(count);
  }
  useEffect( () => {
    console.log("you clicked", [count]);
  })

  return (
    <div>
        <h1>Count is {count}</h1>
        <button onClick={inc}>increment me</button>
        <br />
        <br />
        <button onClick={dec}>decrement me</button>
        <br />
        <br />
        <button onClick={res}>reset me</button>
    </div>
  )
}